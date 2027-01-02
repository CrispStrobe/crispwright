; CrispC64 Cleanroom MIT Demo .PRG (10 SYS 2064)
; Exercises:
;   - VIC-II text screen + color RAM banner + animated border/raster effect
;   - Hardware Sprite 0 (2x expanded) controlled by Joystick Port 2 ($DC00)
;   - 3-voice SID chord / arpeggio on Fire or Space
;
; SPDX-License-Identifier: MIT

.segment "LOADADDR"
    .word $0801

.segment "BASICSTUB"
    .word nextline
    .word 10
    .byte $9E, " 2064", 0
nextline:
    .word 0

.segment "CODE"
start:
    sei
    lda #$35             ; Keep I/O + RAM visible ($A000-$BFFF & $E000-$FFFF as RAM if needed; keep KERNAL off)
    ; Actually keep $37 (standard) so BASIC/KERNAL stay clean
    lda #$37
    sta $01

    ; Dark blue screen & light blue border
    lda #$06
    sta $D021
    lda #$0E
    sta $D020

    ; Clear screen ($0400..$07E7) with spaces ($20) and cyan color ($03)
    ldx #0
@clr:
    lda #$20
    sta $0400, x
    sta $0500, x
    sta $0600, x
    sta $06E8, x
    lda #$03
    sta $D800, x
    sta $D900, x
    sta $DA00, x
    sta $DAE8, x
    inx
    bne @clr

    ; Print banner at row 2 ($0400 + 80 + 8 = $0458)
    ldx #0
@msg:
    lda banner_scr, x
    beq @msg_done
    sta $0458, x
    lda #$01             ; White text
    sta $D858, x
    inx
    bne @msg
@msg_done:

    ; Copy 64-byte diamond sprite to $2000 (sprite pointer = $2000/64 = $80)
    ldx #0
@spr:
    lda sprite_data, x
    sta $2000, x
    inx
    cpx #63
    bne @spr

    lda #$80
    sta $07F8            ; Sprite 0 pointer = $80 ($2000)
    lda #$01
    sta $D015            ; Enable Sprite 0
    sta $D017            ; Y expand
    sta $D01D            ; X expand
    lda #$07             ; Yellow
    sta $D027

    lda #160
    sta spr_x
    lda #130
    sta spr_y
    lda #1
    sta vx
    sta vy

    ; Configure SID: master vol 15, Voice 1 Pulse (50% duty), Voice 2 Triangle
    lda #$0F
    sta $D418
    lda #$00
    sta $D402
    lda #$08
    sta $D403            ; PW = $0800 (50% square)
    lda #$19
    sta $D405            ; Attack=1, Decay=9
    lda #$46
    sta $D406            ; Sustain=4, Release=6
    lda #$09
    sta $D40C            ; Voice 2 AD
    lda #$35
    sta $D40D            ; Voice 2 SR

    ; Trigger initial welcome chord
    lda #$00
    sta note_idx
    jsr play_note

main_loop:
    ; Wait for raster line 252
:   lda $D012
    cmp #252
    bne :-
:   lda $D012
    cmp #252
    beq :-

    inc frame_cnt

    ; Release SID gate after 12 frames so note decays cleanly
    lda gate_timer
    beq @read_joy
    dec gate_timer
    bne @read_joy
    lda #$40             ; Pulse gate OFF
    sta $D404
    lda #$10             ; Triangle gate OFF
    sta $D40B

@read_joy:
    ; Read Joystick Port 2 ($DC00 active low: bit0=U, 1=D, 2=L, 3=R, 4=Fire)
    lda $DC00
    eor #$FF
    and #$1F
    sta joy_now

    and #$0F
    beq @auto_bounce

    lda joy_now
    and #$01             ; Up
    beq :+
    dec spr_y
    dec spr_y
:   lda joy_now
    and #$02             ; Down
    beq :+
    inc spr_y
    inc spr_y
:   lda joy_now
    and #$04             ; Left
    beq :+
    dec spr_x
    dec spr_x
:   lda joy_now
    and #$08             ; Right
    beq @check_fire
    inc spr_x
    inc spr_x
    jmp @check_fire

@auto_bounce:
    lda spr_x
    clc
    adc vx
    sta spr_x
    cmp #36
    bcc @fx
    cmp #240
    bcc @my
@fx:
    lda #0
    sec
    sbc vx
    sta vx
@my:
    lda spr_y
    clc
    adc vy
    sta spr_y
    cmp #76
    bcc @fy
    cmp #200
    bcc @check_fire
@fy:
    lda #0
    sec
    sbc vy
    sta vy

@check_fire:
    lda joy_now
    and #$10             ; Fire button
    beq @no_fire
    lda joy_prev
    and #$10
    bne @no_fire
    inc note_idx
    inc $D027            ; Cycle sprite color
    jsr play_note
@no_fire:
    lda joy_now
    sta joy_prev

    ; Update Sprite 0 position
    lda spr_x
    sta $D000
    lda spr_y
    sta $D001
    lda #0
    sta $D010

    ; Subtle animated border strip every 32 frames
    lda frame_cnt
    lsr a
    lsr a
    lsr a
    lsr a
    lsr a
    and #3
    tax
    lda border_cols, x
    sta $D020

    jmp main_loop

play_note:
    lda note_idx
    and #7
    tax
    lda freq_lo, x
    sta $D400
    lda freq_hi, x
    sta $D401
    ; Voice 2 one octave lower
    lda freq_hi, x
    lsr a
    sta $D408
    lda freq_lo, x
    ror a
    sta $D407
    lda #$41             ; Pulse + Gate ON
    sta $D404
    lda #$11             ; Triangle + Gate ON
    sta $D40B
    lda #12
    sta gate_timer
    rts

; C64 screen codes for "CRISPC64 READY - JOY2 + FIRE"
banner_scr:
    .byte 3, 18, 9, 19, 16, 3, 54, 52, 32, 18, 5, 1, 4, 25, 32, 45, 32, 10, 15, 25, 50, 32, 43, 32, 6, 9, 18, 5, 0

border_cols:
    .byte $0E, $03, $0B, $06

; PAL SID frequencies (C4, D4, E4, F4, G4, A4, B4, C5)
freq_lo:
    .byte $25, $F1, $F6, $8F, $DF, $D6, $79, $4B
freq_hi:
    .byte $11, $13, $15, $17, $1A, $1D, $20, $22

spr_x:      .byte 160
spr_y:      .byte 130
vx:         .byte 1
vy:         .byte 1
joy_now:    .byte 0
joy_prev:   .byte 0
frame_cnt:  .byte 0
note_idx:   .byte 0
gate_timer: .byte 0

sprite_data:
    .byte $00, $18, $00
    .byte $00, $3C, $00
    .byte $00, $7E, $00
    .byte $00, $FF, $00
    .byte $01, $FF, $80
    .byte $03, $FF, $C0
    .byte $07, $DB, $E0
    .byte $0F, $DB, $F0
    .byte $1F, $FF, $F8
    .byte $3F, $FF, $FC
    .byte $7F, $FF, $FE
    .byte $3F, $FF, $FC
    .byte $1F, $C3, $F8
    .byte $0F, $81, $F0
    .byte $07, $FF, $E0
    .byte $03, $FF, $C0
    .byte $01, $FF, $80
    .byte $00, $FF, $00
    .byte $00, $7E, $00
    .byte $00, $3C, $00
    .byte $00, $18, $00
