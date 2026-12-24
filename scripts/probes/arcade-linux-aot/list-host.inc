// SPDX-License-Identifier: BSD-3-Clause

enum {
    MAX_LISTS = 4096, MAX_LIST_ITEMS = 4096,
    MAX_NUMERIC_LIST_ITEMS = 2 * 1024 * 1024,
    MAX_NUMERIC_LIST_BYTES = 64 * 1024 * 1024, MAX_TEXT_LIST_BYTES = 64 * 1024 * 1024,
    MAX_TILE_LIST_BYTES = 256 * 1024 * 1024
};

struct arcade_list {
    struct arcade_list *next;
    void *items;
    enum arcade_list_kind kind;
    size_t length, capacity;
    bool marked, read_only;
};

static bool list_is_read_only(const struct arcade_list *list) {
    return list->read_only;
}

static void seal_list(struct arcade_list *list) {
    list->read_only = true;
}

static struct arcade_list *lists;
static size_t list_count, numeric_list_bytes, text_list_bytes, tile_list_bytes;
static struct arcade_list *const *const *global_lists;
static size_t global_list_count;

static bool is_numeric_list(const struct arcade_list *list) {
    return list->kind == ARCADE_LIST_NUMBER || list->kind == ARCADE_LIST_REAL;
}

static bool is_tile_list(const struct arcade_list *list) {
    return list->kind == ARCADE_LIST_LOCATION || list->kind == ARCADE_LIST_LEGACY_TILE;
}

static size_t list_item_size(const struct arcade_list *list) {
    if (list->kind == ARCADE_LIST_BYTES || list->kind == ARCADE_LIST_BOOLEAN) return sizeof(uint8_t);
    if (list->kind == ARCADE_LIST_TEXT) return sizeof(struct arcade_text_value);
    if (list->kind == ARCADE_LIST_REAL) return sizeof(double);
    return list->kind == ARCADE_LIST_NUMBER ? sizeof(int32_t) : sizeof(struct arcade_list_item);
}

static struct arcade_list_item load_list_item(const struct arcade_list *list, size_t index) {
    if (list->kind == ARCADE_LIST_NUMBER) {
        const int32_t *items = list->items;
        return (struct arcade_list_item){.number = items[index]};
    }
    if (list->kind == ARCADE_LIST_REAL) {
        const double *items = list->items;
        return (struct arcade_list_item){.real = items[index]};
    }
    if (list->kind == ARCADE_LIST_BOOLEAN) {
        const uint8_t *items = list->items;
        return (struct arcade_list_item){.boolean_cell = items[index]};
    }
    const struct arcade_list_item *items = list->items;
    return items[index];
}

static void store_list_item(struct arcade_list *list, size_t index, struct arcade_list_item value) {
    if (list->kind == ARCADE_LIST_NUMBER) {
        int32_t *items = list->items;
        items[index] = value.number;
    } else if (list->kind == ARCADE_LIST_REAL) {
        double *items = list->items;
        items[index] = value.real;
    } else if (list->kind == ARCADE_LIST_BOOLEAN) {
        uint8_t *items = list->items;
        items[index] = value.boolean_cell;
    } else {
        struct arcade_list_item *items = list->items;
        items[index] = value;
    }
}

static void reserve_list_items(struct arcade_list *list, size_t needed, const char *source, int line) {
    if (needed <= list->capacity) return;
    const bool numeric = is_numeric_list(list);
    const bool tiles = is_tile_list(list);
    // A tile query can match every cell of the largest map.
    size_t limit = numeric ? MAX_NUMERIC_LIST_ITEMS : tiles ? ARCADE_TILEMAP_CELLS : MAX_LIST_ITEMS;
    if (needed > limit) {
        SDL_SetError("%s:%d: Arcade list exceeds %zu entries", source, line, limit);
        fail("Grow Arcade list");
    }
    const size_t width = list_item_size(list);
    const bool text = list->kind == ARCADE_LIST_TEXT;
    size_t *tracked = numeric ? &numeric_list_bytes : text ? &text_list_bytes : tiles ? &tile_list_bytes : NULL;
    if (tracked) {
        const unsigned byte_limit = numeric ? MAX_NUMERIC_LIST_BYTES : text ? MAX_TEXT_LIST_BYTES : MAX_TILE_LIST_BYTES;
        const size_t available = list->capacity + (byte_limit - *tracked) / width;
        if (needed > available) {
            SDL_SetError("%s:%d: Arcade %s lists exceed %u bytes", source, line,
                numeric ? "numeric" : text ? "text" : "tile", byte_limit);
            fail("Grow Arcade list");
        }
        if (limit > available) limit = available;
    }
    const size_t doubled = list->capacity ? list->capacity * 2 : 4;
    const size_t grown = needed > doubled ? needed : doubled;
    const size_t capacity = grown < limit ? grown : limit;
    void *items = realloc(list->items, capacity * width);
    if (!items) fail("Grow Arcade list");
    if (tracked) *tracked += (capacity - list->capacity) * width;
    list->items = items;
    list->capacity = capacity;
}

struct arcade_list *game_create_list(enum arcade_list_kind kind, size_t count, const void *items,
        const char *source, int line) {
    if (list_count >= MAX_LISTS) {
        SDL_SetError("%s:%d: Arcade list limit reached before the next frame boundary", source, line);
        fail("Create Arcade list");
    }
    struct arcade_list *list = calloc(1, sizeof(*list));
    if (!list) fail("Create Arcade list");
    list->kind = kind;
    reserve_list_items(list, count, source, line);
    if (count) {
        const size_t bytes = count * list_item_size(list);
        if (kind == ARCADE_LIST_BYTES) memset(list->items, 0, bytes);
        else memcpy(list->items, items, bytes);
    }
    list->length = count;
    list->next = lists;
    lists = list;
    list_count++;
    return list;
}

struct arcade_list *game_create_buffer(int32_t length, const char *source, int line) {
    if (length < 0 || length > MAX_LIST_ITEMS) {
        SDL_SetError("%s:%d: Arcade Buffer length must be from 0 to %d", source, line, MAX_LIST_ITEMS);
        fail("Create Arcade Buffer");
    }
    return game_create_list(ARCADE_LIST_BYTES, (size_t)length, NULL, source, line);
}

static void require_arcade_buffer(const struct arcade_list *buffer, const char *source, int line) {
    if (!buffer || buffer->kind != ARCADE_LIST_BYTES) {
        SDL_SetError("%s:%d: Cannot read or write an uninitialized Arcade Buffer", source, line);
        fail("Access Arcade Buffer");
    }
}

struct arcade_list *game_checked_buffer(struct arcade_list *buffer, const char *source, int line) {
    require_arcade_buffer(buffer, source, line);
    return buffer;
}

int32_t game_buffer_get(const struct arcade_list *buffer, int32_t index) {
    if (index < 0 || (size_t)index >= buffer->length) return 0;
    return ((const uint8_t *)buffer->items)[index];
}

void game_buffer_set(struct arcade_list *buffer, int32_t index, int32_t value) {
    if (index < 0 || (size_t)index >= buffer->length) return;
    ((uint8_t *)buffer->items)[index] = (uint8_t)value;
}

static size_t image_rows_length(const struct arcade_image *image, int32_t column, const struct arcade_list *buffer) {
    if (column < 0 || column >= image->width || !image->height) return 0;
    const size_t remaining = (size_t)(image->width - column) * image->height;
    return buffer->length < remaining ? buffer->length : remaining;
}

void game_image_get_rows(const struct arcade_image *image, int32_t column, struct arcade_list *buffer,
        const char *source, int line) {
    image = arcade_checked_image(image, ARCADE_MAX_SPRITE_IMAGE, ARCADE_MAX_SPRITE_IMAGE, source, line);
    require_arcade_buffer(buffer, source, line);
    const size_t count = image_rows_length(image, column, buffer);
    uint8_t *bytes = buffer->items;
    for (size_t index = 0; index < count; index++) {
        const size_t pixel = (index % image->height) * image->width + column + index / image->height;
        bytes[index] = image->pixels[pixel];
    }
}

void game_image_set_rows(const struct arcade_image *image, int32_t column, const struct arcade_list *buffer,
        const char *source, int line) {
    struct owned_image *target = writable_image(image, source, line);
    require_arcade_buffer(buffer, source, line);
    const size_t count = image_rows_length(image, column, buffer);
    const uint8_t *bytes = buffer->items;
    for (size_t index = 0; index < count; index++) {
        const size_t pixel = (index % image->height) * image->width + column + index / image->height;
        target->pixels[pixel] = palette_color(bytes[index], source, line);
    }
    if (count) refresh_image_sprites(target);
}

static struct arcade_list *snapshot_kind_set(const struct scene_kinds *scene, int32_t kind, const char *source, int line) {
    struct arcade_list_item items[MAX_SPRITES];
    if (kind < 0) return game_create_list(ARCADE_LIST_SPRITE, 0, NULL, source, line);
    size_t count = 0;
    for (unsigned index = 0; index < scene->count; index++) {
        const struct kind_membership member = scene->entries[index];
        if (in_kind_set(member, kind)) items[count++] = (struct arcade_list_item){.sprite = game_capture_sprite(member.slot)};
    }
    return game_create_list(ARCADE_LIST_SPRITE, count, items, source, line);
}

struct arcade_list *game_sprites_of_kind(int32_t kind, const char *source, int line) {
    return snapshot_kind_set(&sprite_kinds[current_dialog_depth()], kind, source, line);
}

struct arcade_list *game_sprites_within(int32_t kind, double distance, struct arcade_sprite_ref center,
        const char *source, int line) {
    struct arcade_list_item items[MAX_SPRITES];
    double distances[MAX_SPRITES];
    size_t count = 0;
    const struct scene_kinds *scene = &sprite_kinds[current_dialog_depth()];
    for (unsigned index = 0; index < scene->count; index++) {
        const struct kind_membership member = scene->entries[index];
        if (!in_kind_set(member, kind)) continue;
        const struct arcade_sprite_ref sprite = game_capture_sprite(member.slot);
        const double current = game_sprite_distance_between(sprite, center, source, line);
        if (!(current <= distance)) continue;
        // Equal distances keep the original scene kind order.
        size_t at = count++;
        for (; at && distances[at - 1] > current; at--) {
            distances[at] = distances[at - 1];
            items[at] = items[at - 1];
        }
        distances[at] = current;
        items[at] = (struct arcade_list_item){.sprite = sprite};
    }
    return game_create_list(ARCADE_LIST_SPRITE, count, items, source, line);
}

struct arcade_list *game_snapshot_sprite_kind(struct arcade_scene_kind_index index, int32_t kind,
                                              const char *source, int line) {
    if (!game_has_sprite_kind(index, kind)) {
        SDL_SetError("%s:%d: Arcade sprite kind has no set in this scene.", source, line);
        fail("Read Arcade sprite set");
    }
    return snapshot_kind_set(&sprite_kinds[index.depth], kind, source, line);
}

struct arcade_list *game_tiles_of_type(const struct arcade_image *image, const char *source, int line) {
    struct arcade_tile_selection selection;
    game_select_tiles(&selection, image);
    struct arcade_list *list = game_create_list(ARCADE_LIST_LOCATION, 0, NULL, source, line);
    for (struct arcade_tile_location tile; (tile = game_next_selected_tile(&selection)).valid;) {
        game_list_push(list, (struct arcade_list_item){.location = tile}, source, line);
    }
    return list;
}

struct arcade_list *game_legacy_tiles_of_type(int32_t color, const char *source, int line) {
    struct arcade_tile_selection selection;
    game_select_legacy_tiles(&selection, color, source, line);
    struct arcade_list *list = game_create_list(ARCADE_LIST_LEGACY_TILE, 0, NULL, source, line);
    for (struct arcade_legacy_tile tile; (tile = game_next_selected_legacy_tile(&selection)).origin;) {
        game_list_push(list, (struct arcade_list_item){.legacy_tile = tile}, source, line);
    }
    return list;
}

int32_t game_list_length(const struct arcade_list *list) {
    return list ? (int32_t)list->length : 0;
}

static size_t list_search_start(const struct arcade_list *list, int32_t from, const char *source, int line) {
    if (!list) {
        SDL_SetError("%s:%d: Cannot search an uninitialized Arcade list", source, line);
        fail("Search Arcade list");
        return 0;
    }
    const int64_t start = from < 0 ? (int64_t)list->length + from : from;
    return start < 0 ? 0 : (size_t)start;
}

int32_t game_list_number_index_of(const struct arcade_list *list, int32_t number, int32_t from,
                                  const char *source, int line) {
    const size_t start = list_search_start(list, from, source, line);
    const int32_t *items = list->items;
    for (size_t index = start; index < list->length; ++index) {
        if (items[index] == number) return (int32_t)index;
    }
    return -1;
}

int32_t game_list_real_index_of(const struct arcade_list *list, double number, int32_t from,
                                  const char *source, int line) {
    const size_t start = list_search_start(list, from, source, line);
    const double *items = list->items;
    for (size_t index = start; index < list->length; ++index) {
        if (items[index] == number) return (int32_t)index;
    }
    return -1;
}

int32_t game_list_image_index_of(const struct arcade_list *list, const struct arcade_image *image, int32_t from,
                                 const char *source, int line) {
    const size_t start = list_search_start(list, from, source, line);
    const struct arcade_list_item *items = list->items;
    for (size_t index = start; index < list->length; ++index) {
        if (items[index].image == image) return (int32_t)index;
    }
    return -1;
}

int32_t game_list_text_index_of(const struct arcade_list *list, struct arcade_text_value text, int32_t from,
                                const char *source, int line) {
    const size_t start = list_search_start(list, from, source, line);
    const struct arcade_text_value *items = list->items;
    for (size_t index = start; index < list->length; ++index) {
        if (game_text_equal(items[index], text)) return (int32_t)index;
    }
    return -1;
}

static void require_list_index(const struct arcade_list *list, int32_t index, const char *source, int line) {
    if (!list || index < 0 || (size_t)index >= list->length) {
        SDL_SetError("%s:%d: Arcade list index %d is out of bounds", source, line, index);
        fail("Access Arcade list");
    }
}

static bool sparse_list(const struct arcade_list *list) {
    return list && (list->kind == ARCADE_LIST_BOOLEAN || list->kind == ARCADE_LIST_BOOLEAN_ROWS);
}

struct arcade_list_item game_list_get(const struct arcade_list *list, int32_t index, const char *source, int line) {
    if ((sparse_list(list) || (list && list->kind == ARCADE_LIST_LOCATION)) &&
            (index < 0 || (size_t)index >= list->length)) return (struct arcade_list_item){0};
    require_list_index(list, index, source, line);
    return load_list_item(list, (size_t)index);
}

double game_list_number_for_ordering(const struct arcade_list *list, int32_t index, const char *source, int line) {
    if (!list) require_list_index(list, index, source, line);
    // Relational comparison of an absent element follows MakeCode's NaN coercion.
    if (index < 0 || (size_t)index >= list->length) return NAN;
    const struct arcade_list_item item = load_list_item(list, (size_t)index);
    return list->kind == ARCADE_LIST_REAL ? item.real : (double)item.number;
}

const struct arcade_image *game_list_image_at(const struct arcade_list *list, int32_t index,
        const char *source, int line) {
    // An initialized array returns undefined for a missing image. A missing
    // array is still an invalid receiver.
    if (!list) require_list_index(list, index, source, line);
    return index >= 0 && (size_t)index < list->length ? load_list_item(list, (size_t)index).image : NULL;
}

struct arcade_tilemap *game_list_tilemap_at(const struct arcade_list *list, int32_t index,
        const char *source, int line) {
    if (!list) require_list_index(list, index, source, line);
    return index >= 0 && (size_t)index < list->length ? load_list_item(list, (size_t)index).tilemap : NULL;
}

static int32_t list_random_index(const struct arcade_list *list, bool allow_empty, const char *source, int line) {
    if (allow_empty && list && !list->length) {
        // The pinned array helper evaluates randomRange(0, length - 1) before indexing.
        (void)game_randint(0, -1);
        return -1;
    }
    require_list_index(list, 0, source, line);
    return game_randint(0, (int32_t)list->length - 1);
}

struct arcade_list_item game_list_pick_random(const struct arcade_list *list, bool allow_empty,
        const char *source, int line) {
    const int32_t index = list_random_index(list, allow_empty, source, line);
    return index < 0 ? (struct arcade_list_item){0} : load_list_item(list, (size_t)index);
}

void game_list_set(struct arcade_list *list, int32_t index, struct arcade_list_item value,
        const char *source, int line) {
    // Writing past the end makes a list longer. The items between are undefined, which only a reference can hold.
    const bool holds_undefined = list && (list->kind == ARCADE_LIST_IMAGE || list->kind == ARCADE_LIST_SPRITE ||
        list->kind == ARCADE_LIST_ROWS || list->kind == ARCADE_LIST_TILEMAP);
    if (sparse_list(list) && index < 0) return;
    if (sparse_list(list) || (list && index >= 0 && (holds_undefined || (size_t)index == list->length))) {
        const size_t count = (size_t)index + 1;
        if (count > list->length) {
            reserve_list_items(list, count, source, line);
            const size_t width = list_item_size(list);
            memset((unsigned char *)list->items + list->length * width, 0, (count - list->length) * width);
            list->length = count;
        }
    }
    require_list_index(list, index, source, line);
    store_list_item(list, (size_t)index, value);
}

static size_t append_list_item(struct arcade_list *list, const char *source, int line) {
    if (!list) {
        SDL_SetError("%s:%d: Cannot append to an uninitialized Arcade list", source, line);
        fail("Update Arcade list");
    }
    reserve_list_items(list, list->length + 1, source, line);
    return list->length++;
}

void game_list_push(struct arcade_list *list, struct arcade_list_item value,
        const char *source, int line) {
    store_list_item(list, append_list_item(list, source, line), value);
}

static void require_mutable_list(const struct arcade_list *list, const char *source, int line) {
    if (list && !list_is_read_only(list)) return;
    SDL_SetError("%s:%d: Update an initialized, mutable Arcade list", source, line);
    fail("Update Arcade list");
}

void game_list_reverse(struct arcade_list *list, const char *source, int line) {
    require_mutable_list(list, source, line);
    const size_t width = list_item_size(list);
    unsigned char *items = list->items;
    for (size_t left = 0; left < list->length / 2; left++) {
        unsigned char *first = items + left * width, *last = items + (list->length - 1 - left) * width;
        for (size_t byte = 0; byte < width; byte++) {
            const unsigned char saved = first[byte];
            first[byte] = last[byte];
            last[byte] = saved;
        }
    }
}

struct arcade_list *game_list_slice(const struct arcade_list *list, int32_t start, int32_t end,
        const char *source, int line) {
    if (!list) {
        SDL_SetError("%s:%d: Slice an initialized Arcade list", source, line);
        fail("Read Arcade list");
    }
    const int64_t length = (int64_t)list->length;
    int64_t first = start < 0 ? length + start : start;
    int64_t limit = end < 0 ? length + end : end;
    if (first < 0) first = 0;
    if (limit > length) limit = length;
    const size_t count = limit > first ? (size_t)(limit - first) : 0;
    const void *items = count ? (const unsigned char *)list->items + (size_t)first * list_item_size(list) : NULL;
    return game_create_list(list->kind, count, items, source, line);
}

static size_t open_list_item(struct arcade_list *list, int32_t index, const char *source, int line) {
    const size_t end = append_list_item(list, source, line);
    const int64_t effective = index < 0 ? (int64_t)end + index : index;
    const size_t at = effective < 0 ? 0 : (uint64_t)effective > end ? end : (size_t)effective;
    const size_t width = list_item_size(list);
    unsigned char *item = (unsigned char *)list->items + at * width;
    memmove(item + width, item, (end - at) * width);
    return at;
}

void game_list_insert_at(struct arcade_list *list, int32_t index, struct arcade_list_item value,
        const char *source, int line) {
    store_list_item(list, open_list_item(list, index, source, line), value);
}

static void erase_list_item(struct arcade_list *list, size_t index) {
    const size_t width = list_item_size(list);
    unsigned char *item = (unsigned char *)list->items + index * width;
    list->length--;
    memmove(item, item + width, (list->length - index) * width);
}

struct arcade_list_item game_list_remove_at(struct arcade_list *list, int32_t index, const char *source, int line) {
    if (!list) require_list_index(list, index, source, line);
    if (index < 0 || (size_t)index >= list->length) return (struct arcade_list_item){0};
    const struct arcade_list_item item = load_list_item(list, (size_t)index);
    erase_list_item(list, (size_t)index);
    return item;
}

struct arcade_list_item game_list_shift(struct arcade_list *list, bool allow_empty, const char *source, int line) {
    if (allow_empty && list && !list->length) return (struct arcade_list_item){0};
    require_list_index(list, 0, source, line);
    const struct arcade_list_item first = load_list_item(list, 0);
    erase_list_item(list, 0);
    return first;
}

struct arcade_list_item game_list_pop(struct arcade_list *list, bool allow_empty, const char *source, int line) {
    require_mutable_list(list, source, line);
    if (allow_empty && !list->length) return (struct arcade_list_item){0};
    const int32_t last = (int32_t)list->length - 1;
    require_list_index(list, last, source, line);
    const struct arcade_list_item item = load_list_item(list, (size_t)last);
    list->length--;
    return item;
}

void game_list_splice(struct arcade_list *list, int32_t start, int32_t count, const char *source, int line) {
    require_mutable_list(list, source, line);
    if (start < 0 || (size_t)start >= list->length || count <= 0) return;
    const size_t available = list->length - (size_t)start;
    const size_t removed = (size_t)count < available ? (size_t)count : available;
    const size_t width = list_item_size(list);
    unsigned char *item = (unsigned char *)list->items + (size_t)start * width;
    memmove(item, item + removed * width, (available - removed) * width);
    list->length -= removed;
}

struct arcade_text_value game_list_text_at(const struct arcade_list *list, int32_t index,
        const char *source, int line) {
    require_list_index(list, index, source, line);
    return ((const struct arcade_text_value *)list->items)[index];
}

struct arcade_text_value game_list_text_pick_random(const struct arcade_list *list, bool allow_empty,
        const char *source, int line) {
    const int32_t index = list_random_index(list, allow_empty, source, line);
    return index < 0 ? (struct arcade_text_value){0} : game_list_text_at(list, index, source, line);
}

struct arcade_text_value game_list_text_shift(struct arcade_list *list, bool allow_empty,
        const char *source, int line) {
    if (allow_empty && list && !list->length) return (struct arcade_text_value){0};
    const struct arcade_text_value first = game_list_text_at(list, 0, source, line);
    erase_list_item(list, 0);
    return first;
}

struct arcade_text_value game_list_text_pop(struct arcade_list *list, const char *source, int line) {
    require_mutable_list(list, source, line);
    if (!list->length) return (struct arcade_text_value){.kind = ARCADE_TEXT_UNDEFINED};
    list->length--;
    return ((const struct arcade_text_value *)list->items)[list->length];
}

void game_list_text_set(struct arcade_list *list, int32_t index, struct arcade_text_value value,
        const char *source, int line) {
    require_list_index(list, index, source, line);
    ((struct arcade_text_value *)list->items)[index] = value;
}

void game_list_text_insert_at(struct arcade_list *list, int32_t index, struct arcade_text_value value,
        const char *source, int line) {
    const size_t at = open_list_item(list, index, source, line);
    ((struct arcade_text_value *)list->items)[at] = value;
}

void game_list_text_push(struct arcade_list *list, struct arcade_text_value value,
        const char *source, int line) {
    const size_t index = append_list_item(list, source, line);
    ((struct arcade_text_value *)list->items)[index] = value;
}

void game_track_lists(struct arcade_list *const *const *bindings, size_t count) {
    global_lists = bindings;
    global_list_count = count;
}

static bool list_keeps_sprite(struct arcade_sprite_ref ref) {
    for (const struct arcade_list *list = lists; list; list = list->next) {
        if (list->kind != ARCADE_LIST_SPRITE) continue;
        const struct arcade_list_item *items = list->items;
        for (size_t index = 0; index < list->length; index++) {
            if (same_sprite(items[index].sprite, ref)) return true;
        }
    }
    return false;
}

static void mark_list(struct arcade_list *list) {
    if (!list || list->marked) return;
    list->marked = true;
    if (list->kind != ARCADE_LIST_ROWS && list->kind != ARCADE_LIST_BOOLEAN_ROWS) return;
    const struct arcade_list_item *items = list->items;
    for (size_t index = 0; index < list->length; index++) mark_list(items[index].list);
}

static void mark_lists(const void *storage, const size_t *offsets, size_t count) {
    const unsigned char *locals = storage;
    for (size_t index = 0; index < count; index++) {
        struct arcade_list *const *binding = (const void *)(locals + offsets[index]);
        mark_list(*binding);
    }
}

static void mark_fiber_lists(const struct arcade_fiber *fiber) {
    for (const struct arcade_saved_call *saved = fiber->saved_calls; saved; saved = saved->next) {
        mark_lists(saved->locals, fiber->list_offsets, fiber->list_offset_count);
    }
    mark_lists(fiber->locals, fiber->list_offsets, fiber->list_offset_count);
}

static void release_list(struct arcade_list **link) {
    struct arcade_list *list = *link;
    *link = list->next;
    if (is_numeric_list(list)) numeric_list_bytes -= list->capacity * list_item_size(list);
    if (is_tile_list(list)) tile_list_bytes -= list->capacity * list_item_size(list);
    if (list->kind == ARCADE_LIST_TEXT) text_list_bytes -= list->capacity * sizeof(struct arcade_text_value);
    free(list->items);
    free(list);
    list_count--;
}

static void collect_lists(void) {
    if (!lists) return;
    for (size_t index = 0; index < global_list_count; index++) {
        mark_list(*global_lists[index]);
    }
    for (const struct arcade_callback_context *context = callback_contexts; context; context = context->next) {
        mark_lists(context->locals, context->roots->list_offsets, context->roots->list_count);
    }
    for (unsigned slot = 0; slot < MAX_SPRITES; slot++) {
        if (!sprites[slot].alive) continue;
        for (unsigned depth = 0; depth <= MAX_DIALOG_DEPTH; depth++) {
            struct arcade_list *frames = sprites[slot].animations[depth].list;
            mark_list(frames);
        }
    }
    mark_fiber_lists(&startup_script);
    mark_fiber_lists(&frame_script);
    for (unsigned index = 0; index < MAX_FIBERS; index++) mark_fiber_lists(&fibers[index]);

    for (struct arcade_list **link = &lists; *link;) {
        struct arcade_list *list = *link;
        if (list->marked) {
            if (list->kind == ARCADE_LIST_IMAGE) {
                const struct arcade_list_item *items = list->items;
                for (size_t index = 0; index < list->length; index++) mark_image(items[index].image);
            }
            list->marked = false;
            link = &list->next;
        } else {
            release_list(link);
        }
    }
}
