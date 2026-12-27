; SPDX-License-Identifier: BSD-3-Clause
; Functional AT input probe. Leave the guest's observations at 0000:0500.
bits 16
org 0x7c00
cli
xor ax, ax
mov ss, ax
mov sp, 0x7c00
mov es, ax
cld
mov di, 0x500
mov cx, 10
rep stosb
mov di, 0x500
; 8N1 with DLAB clear. The worker must deliver bytes in order.
mov dx, 0x3fb
mov al, 3
out dx, al
; Enable the auxiliary port and mouse reporting.
call ready
mov al, 0xa8
out 0x64, al
call ready
mov al, 0xd4
out 0x64, al
call ready
mov al, 0xf4
out 0x60, al
; ACK followed by two three-byte packets.
mov cx, 7
.mouse:
in al, 0x64
test al, 1
jz .mouse
in al, 0x60
stosb
loop .mouse
mov cx, 3
.serial:
mov dx, 0x3fd
in al, dx
test al, 1
jz .serial
mov dx, 0x3f8
in al, dx
stosb
loop .serial
hlt
ready:
in al, 0x64
test al, 2
jnz ready
ret
times 510 - ($-$$) db 0
dw 0xaa55
