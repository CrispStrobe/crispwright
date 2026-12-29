; SPDX-License-Identifier: BSD-3-Clause
; Boot the unmodified Media Lab native Sieve from floppy sector two.
bits 16
org 0x7c00
    xor ax, ax
    mov ds, ax
    mov ax, 0x1000
    mov es, ax
    xor bx, bx
    mov ax, 0x0201
    mov cx, 2
    xor dh, dh
    int 0x13
    jc $
    cli
    ; Enable A20 through the AT keyboard controller.
    mov al, 0xd1
    out 0x64, al
    mov al, 0xdf
    out 0x60, al
    lgdt [gdt_pointer]
    mov eax, cr0
    or al, 1
    mov cr0, eax
    jmp 8:flat
align 8
gdt:
    dq 0, 0x00cf9a000000ffff, 0x00cf92000000ffff
gdt_pointer:
    dw $ - gdt - 1
    dd gdt
bits 32
flat:
    mov ax, 16
    mov ds, ax
    mov es, ax
    mov fs, ax
    mov gs, ax
    mov ss, ax
    mov esp, 0x90000
    cld
    ; Map the guest's flat addresses to extended RAM. Native blocks
    ; require paged RAM above the legacy ISA and ROM address range.
    mov esi, 0x10000
    mov edi, 0x110000
    mov ecx, 128
    rep movsd
    xor eax, eax
    mov edi, 0x20000
    mov ecx, 2048
    rep stosd
    mov dword [0x20000], 0x21003
    mov dword [0x21000 + 7*4], 0x7003    ; boot code and GDT
    mov dword [0x21000 + 16*4], 0x110003
    mov dword [0x21000 + 17*4], 0x111003
    mov dword [0x21000 + 18*4], 0x112003
    mov dword [0x21000 + 143*4], 0x18f003 ; stack below 0x90000
    mov eax, 0x20000
    mov cr3, eax
    mov eax, cr0
    or eax, 0x80000000
    mov cr0, eax
    jmp 0x10000
times 510 - ($-$$) db 0
dw 0xaa55
