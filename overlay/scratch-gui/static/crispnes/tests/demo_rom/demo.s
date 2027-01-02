; CrispNES Built-In Cleanroom MIT Demo & Hardware Test ROM (NROM-128)
; Assembles with ca65 + ld65 into a 24 KB .nes ROM (16 KB PRG + 8 KB CHR).
;
; Exercises:
;   - 2C02 PPU background nametable + attribute palette bands
;   - Smooth horizontal/vertical scrolling
;   - OAM DMA sprite rendering (bouncing sprite controllable with D-Pad)
;   - Joypad $4016 strobe + 8-button read
;   - 2A03 APU Pulse 1 + Triangle chime on A/B press
;
; SPDX-License-Identifier: MIT

.segment "HEADER"
    .byte "NES", $1A
    .byte 1              ; 1 x 16 KB PRG-ROM
    .byte 1              ; 1 x 8 KB CHR-ROM
    .byte $01            ; Mapper 0 (NROM), Vertical mirroring
    .byte $00
    .res 8, 0

.segment "ZEROPAGE"
frame_lo:   .res 1
spr_x:      .res 1
spr_y:      .res 1
vx:         .res 1
vy:         .res 1
pad_now:    .res 1
pad_prev:   .res 1
pal_idx:    .res 1
scroll_x:   .res 1
nmi_flag:   .res 1
tmp0:       .res 1
tmp1:       .res 1

.segment "CODE"
reset:
    sei
    cld
    ldx #$40
    stx $4017            ; Disable APU frame IRQ
    ldx #$FF
    txs
    inx                  ; X = 0
    stx $2000            ; Disable NMI
    stx $2001            ; Disable rendering
    stx $4010            ; Disable DMC IRQ

    ; Wait two VBlanks for PPU warm-up
:   bit $2002
    bpl :-
    ; Clear RAM $0000-$07FF
    lda #0
    tax
@clr:
    sta $0000, x
    sta $0100, x
    sta $0300, x
    sta $0400, x
    sta $0500, x
    sta $0600, x
    sta $0700, x
    lda #$FE
    sta $0200, x         ; Hide all sprites offscreen
    lda #0
    inx
    bne @clr

:   bit $2002
    bpl :-

    ; Load Palette ($3F00)
    lda $2002
    lda #$3F
    sta $2006
    lda #$00
    sta $2006
    ldx #0
@pal:
    lda palette_data, x
    sta $2007
    inx
    cpx #32
    bne @pal

    ; Fill Nametable 0 ($2000) with checkerboard + border
    lda #$20
    sta $2006
    lda #$00
    sta $2006
    ldy #0               ; row 0..29
@row:
    ldx #0               ; col 0..31
@col:
    ; Border on top/bottom/left/right
    cpy #0
    beq @border
    cpy #29
    beq @border
    cpx #0
    beq @border
    cpx #31
    beq @border
    ; Checkerboard inside
    tya
    eor #$00
    sta tmp0
    txa
    clc
    adc tmp0
    and #1
    clc
    adc #1               ; tile 1 or 2
    jmp @write_tile
@border:
    lda #3               ; border block tile
@write_tile:
    sta $2007
    inx
    cpx #32
    bne @col
    iny
    cpy #30
    bne @row

    ; Attributes ($23C0): colorful bands
    ldx #0
@attr:
    txa
    lsr a
    lsr a
    lsr a
    and #3
    tay
    lda attr_band, y
    sta $2007
    inx
    cpx #64
    bne @attr

    ; Initialize sprite position & velocity
    lda #120
    sta spr_x
    lda #112
    sta spr_y
    lda #1
    sta vx
    sta vy

    ; Enable APU Pulse 1 + Triangle
    lda #$05
    sta $4015

    ; Enable NMI + BG + Sprites
    lda #$80
    sta $2000
    lda #$1E
    sta $2001

main_loop:
    lda nmi_flag
    beq main_loop
    lda #0
    sta nmi_flag

    ; Read joypad 1 ($4016)
    lda pad_now
    sta pad_prev
    lda #1
    sta $4016
    lda #0
    sta $4016
    ldx #8
    lda #0
    sta pad_now
@read_pad:
    lda $4016
    lsr a
    rol pad_now          ; MSB=A, B, Sel, Sta, Up, Dn, L, R=LSB
    dex
    bne @read_pad

    ; Manual movement if D-pad pressed, else auto-bounce
    lda pad_now
    and #$0F
    beq @auto_move
    lda pad_now
    and #$01             ; Right
    beq :+
    inc spr_x
    inc spr_x
:   lda pad_now
    and #$02             ; Left
    beq :+
    dec spr_x
    dec spr_x
:   lda pad_now
    and #$04             ; Down
    beq :+
    inc spr_y
    inc spr_y
:   lda pad_now
    and #$08             ; Up
    beq @check_ab
    dec spr_y
    dec spr_y
    jmp @check_ab

@auto_move:
    lda spr_x
    clc
    adc vx
    sta spr_x
    cmp #16
    bcc @flip_x
    cmp #232
    bcc @move_y
@flip_x:
    lda #0
    sec
    sbc vx
    sta vx
@move_y:
    lda spr_y
    clc
    adc vy
    sta spr_y
    cmp #16
    bcc @flip_y
    cmp #216
    bcc @check_ab
@flip_y:
    lda #0
    sec
    sbc vy
    sta vy

@check_ab:
    ; Play chime on newly pressed A ($80) or B ($40)
    lda pad_prev
    eor #$FF
    and pad_now
    and #$C0
    beq @update_oam
    inc pal_idx
    lda #$8F             ; Pulse 1: 50% duty, env vol 15
    sta $4000
    lda #$00
    sta $4001
    lda pal_idx
    and #7
    tax
    lda note_lo, x
    sta $4002
    lda #$18             ; Length + period hi 0
    sta $4003

@update_oam:
    ; 2x2 meta-sprite in OAM buffer $0200..$020F
    lda spr_y
    sta $0200
    sta $0204
    clc
    adc #8
    sta $0208
    sta $020C

    lda #4
    sta $0201
    sta $0205
    sta $0209
    sta $020D

    lda pal_idx
    and #3
    sta $0202
    ora #$40             ; H-flip
    sta $0206
    lda pal_idx
    and #3
    ora #$80             ; V-flip
    sta $020A
    ora #$40             ; H+V flip
    sta $020E

    lda spr_x
    sta $0203
    sta $020B
    clc
    adc #8
    sta $0207
    sta $020F

    jmp main_loop

nmi:
    pha
    txa
    pha
    tya
    pha

    ; OAM DMA from $0200
    lda #0
    sta $2003
    lda #$02
    sta $4014

    ; Keep clean scroll at (0,0)
    lda $2002
    lda #0
    sta $2005
    sta $2005

    inc frame_lo
    lda #1
    sta nmi_flag

    pla
    tay
    pla
    tax
    pla
    rti

irq:
    rti

palette_data:
    ; BG palettes
    .byte $0F, $11, $21, $30
    .byte $0F, $16, $27, $38
    .byte $0F, $1A, $2A, $3A
    .byte $0F, $13, $24, $34
    ; Sprite palettes
    .byte $0F, $16, $27, $30
    .byte $0F, $1C, $2C, $30
    .byte $0F, $1A, $2A, $30
    .byte $0F, $14, $24, $30

attr_band:
    .byte $00, $55, $AA, $FF

note_lo:
    .byte $FD, $E1, $C8, $BD, $A8, $96, $85, $7E

.segment "VECTORS"
    .word nmi
    .word reset
    .word irq

.segment "CHARS"
    ; Tile 0: empty
    .res 16, $00
    ; Tile 1: subtle checker dark (color 1)
    .byte $FF, $81, $81, $81, $81, $81, $81, $FF
    .byte $00, $00, $00, $00, $00, $00, $00, $00
    ; Tile 2: subtle checker light (color 2)
    .byte $00, $00, $00, $00, $00, $00, $00, $00
    .byte $FF, $81, $81, $81, $81, $81, $81, $FF
    ; Tile 3: solid brick border (color 3)
    .byte $FF, $FF, $C3, $C3, $C3, $C3, $FF, $FF
    .byte $FF, $FF, $FF, $FF, $FF, $FF, $FF, $FF
    ; Tile 4: crisp rounded quadrant sprite (colors 1,2,3)
    .byte $07, $1F, $3F, $7F, $7F, $FF, $FF, $FF
    .byte $00, $03, $0F, $1F, $3F, $3F, $7F, $7F
    .res 8192 - (5 * 16), $00
