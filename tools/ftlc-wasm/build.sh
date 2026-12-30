#!/usr/bin/env bash
# SPDX-License-Identifier: BSD-3-Clause
# Build ftlc.wasm (FTLC hosted on, and compiling for, wasm32-wasi) from pinned,
# unmodified source. Follows FTLC's docs/build.md.
#   build.sh <work dir> [seed ftlc]
# Without a seed the first compiler is built with g++ 14 or later (minutes); a
# seed is a native ftlc 0.4.28 and skips that.
set -euo pipefail
commit=17864652475cad8da4daf2b5b71571fd75eecd27 # 0.4.28
expected=c7e1810aafbbe72057f0c0ada17afdffac586862b31f58623c3c79770b98f1ee
[ $# -ge 1 ] || { sed -n '3,8p' "$0"; exit 2; }
mkdir -p "$1"
work=$(cd "$1" && pwd)
seed=${2:+$(realpath "$2")}
src=$work/ftlc
if [ ! -d "$src/.git" ]; then
    git init -q "$src"
    git -C "$src" fetch -q --depth 1 https://github.com/rysana-os/ftlc "$commit" ||
        git -C "$src" fetch -q --depth 1 https://github.com/CrispStrobe/ftlc "$commit" # our fork
    git -C "$src" checkout -q --detach FETCH_HEAD
fi
[ "$(git -C "$src" rev-parse HEAD)" = "$commit" ] || { echo "$src is not at $commit" >&2; exit 1; }
cd "$src"
mkdir -p build/gen
if [ -z "$seed" ]; then
    cxx=${CXX:-g++-14}
    "$cxx" -std=c++23 -O2 -w src/tools/mkembed.cpp -o build/mkembed
    build/mkembed src build/gen
    "$cxx" -std=c++23 -O2 -w -Isrc -Ibuild/gen src/tools/mkimage.cpp -o build/mkimage
    build/mkimage build/gen/libimage.bin build/gen/libimage_embed.cpp
    "$cxx" -std=c++23 -O0 -w -Isrc -Ibuild/gen src/unity.cpp -static -o build/stage0
    # stage0 is unoptimised; let it build the compiler that does the rest.
    build/stage0 -std=c++23 -O3 -w -Isrc -Ibuild/gen src/unity.cpp -static -o build/stage1
    seed=$src/build/stage1
else
    "$seed" -std=c++23 -O3 -w src/tools/mkembed.cpp -o build/mkembed
fi
target=wasm32-wasi
gen=build/gen/$target
flags="-std=c++23 -O3 -w -DFTL_ARCH_WASM32 -DFTL_OS_WASI -Isrc -I$gen"
mkdir -p "$gen"
build/mkembed src "$gen" "$target"
"$seed" $flags src/tools/mkimage.cpp -o "build/mkimage-$target"
"build/mkimage-$target" "$gen/libimage.bin" "$gen/libimage_embed.cpp"
"$seed" $flags src/unity.cpp -static -o "build/cross-$target"
"build/cross-$target" $flags src/unity.cpp -o "$work/ftlc.wasm"
actual=$(sha256sum "$work/ftlc.wasm" | cut -d' ' -f1)
echo "$actual  $work/ftlc.wasm"
[ "$actual" = "$expected" ] || { echo "expected $expected" >&2; exit 1; }
# The file the optional FTLC pack downloads (README.md, "Update the pack").
gzip -9 -n -c "$work/ftlc.wasm" > "$work/ftlc.wasm.gz"
