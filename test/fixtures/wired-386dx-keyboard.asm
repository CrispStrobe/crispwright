; SPDX-License-Identifier: BSD-3-Clause
; Controller keyboard demo. Assemble at 7C00h, then append 55 AA at byte 510.
    cli
    xor ax,ax
    mov ss,ax
    mov sp,7c00h
    mov ds,ax
    cld
    sti
    mov ax,3
    int 10h
    xor bx,bx
    mov si,offset prompt
letter:
    lodsb
    test al,al
    jz key
    call put
    jmp letter
key:
    xor ah,ah
    int 16h
    cmp al,27
    je halt
    cmp al,13
    je newline
    cmp al,8
    je erase
    cmp al,9
    je tabstop
    cmp al,32
    jb key
    call put
    jmp key
newline:
    call put
    mov al,10
    call put
    jmp key
erase:
    mov ah,3
    int 10h
    test dl,dl
    jz key
    mov al,8
    call put
    mov al,32
    call put
    mov al,8
    call put
    jmp key
tabstop:
    mov al,32
    call put
    mov ah,3
    int 10h
    test dl,7
    jnz tabstop
    jmp key
put:
    mov ah,0eh
    int 10h
    ret
halt:
    cli
    hlt
prompt:
    db 'TYPE:',0
