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
    jz ready
    call put
    jmp letter
ready:
    ; The first editable column and the end of the current row.
    ; Keep both immediately beyond the BIOS data area.
    call position
    mov [0500h],dl
    mov [0501h],dl
key:
    xor ah,ah
    int 16h
    cmp al,27
    jne active
    cli
    hlt
active:
    test al,al
    jnz character
    call navigate
    jmp key
character:
    cmp al,13
    je newline
    cmp al,8
    je erase
    cmp al,9
    je tabstop
    cmp al,32
    jb key
    call typechar
    jmp key
newline:
    call put
    mov al,10
    call put
    jmp ready
erase:
    call position
    cmp dl,[0500h]
    jbe key
    dec dl
    call move
    call clearcell
    jmp key
tabstop:
    mov al,32
    call typechar
    test dl,7
    jnz tabstop
    jmp key
typechar:
    call put
    call position
    test dl,dl
    jnz extend
    ; A wrap starts a new row, even when the screen scrolls.
    mov [0500h],dl
    mov [0501h],dl
extend:
    cmp dl,[0501h]
    jbe done
    mov [0501h],dl
done:
    ret
position:
    mov ah,3
    int 10h
    ret
put:
    mov ah,0eh
    int 10h
    ret
navigate:
    push ax
    call position
    pop ax
    cmp ah,47h
    je home
    cmp ah,4fh
    je rowend
    cmp ah,4bh
    je left
    cmp ah,4dh
    je right
    cmp ah,53h
    je clearcell
    ret
home:
    mov dl,[0500h]
    jmp move
rowend:
    mov dl,[0501h]
    jmp move
left:
    cmp dl,[0500h]
    jbe done
    dec dl
    jmp move
right:
    cmp dl,[0501h]
    jae done
    inc dl
move:
    mov ah,2
    int 10h
    ret
clearcell:
    call position
    cmp dl,[0501h]
    jae done
    mov ax,0a20h
    mov cx,1
    int 10h
    call position
    mov al,dl
    inc al
    cmp al,[0501h]
    jne done
    mov [0501h],dl
    ret
prompt:
    db 'TYPE:',0
