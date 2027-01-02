# NES cartridge development

Use one MIT CrispNES pin in CrispEmu and CrispWright. The original mapper-0
cartridge includes its assembly and ld65 configuration. It is the default
boot image and conformance fixture. Additional distributed cartridges need
provenance and redistribution terms for their source and assets. Local ROM
loads use the user's file without uploading it.

Start with CPU instruction stepping, read-only memory inspection, register
snapshots and one execution breakpoint from the existing Wasm ABI.
Continue from a hit by stepping over the stopped instruction once before
resuming normal frames. Test these calls on the bundled cartridge, then
exercise the rendered controls in a real WebKit session. Each later step
needs focused unit tests and a live interaction with its real guest artifact.

For CrispWright, keep display, sound and input in Controller. The Debugger
must observe and control the active cartridge, without starting a second
emulator. Make sure a device switch or Stop retires both views and pending
messages. First wire CPU addresses and then add source mappings for NROM.

For Code, use ca65/ld65 for the assembly reference. Qualify CrispLLVM's
NROM C candidate with its existing controller fixture before promoting a
compiler package. Keep the relocated ELF and ROM digest with its debug map.
ACK starts with C and the existing NMOS backend. Qualify a separate NROM
link format and startup before offering Pascal or other frontends.

CrispBASIC and Arcade can lower to C against small, bounded NES-specific
services. Reuse the Arcade Linux source lowering where it fits, then test
the NES runtime on its own. Budget CPU RAM, zero page, stack, PRG, CHR,
sprites and vblank. Stock Arcade's runtime expects far more memory than the
NES provides. Reject unsupported operations and assets at build time.

## Dock lifecycle probe

On macOS, with the GUI development dependencies available, run
`node scripts/probes/nes-dock/host.mjs` from the repository root. An optional
argument points to a GUI dependency store. The probe compiles the production
dock component, serves pinned assets on a temporary loopback port and uses
a non-activating WebKit view. It verifies the cartridge and iframe survive
dock switches, that the guest sees controller input, and that project Stop
retires the iframe and cartridge. The complete desktop flow begins from
Machines → NES and is a separate acceptance check.
