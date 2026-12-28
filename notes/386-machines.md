# 386 machines: 386DX on a breadboard and functional PC — notes

Detail for the `386-machines` lane. Open tasks with their definition of done are in
[PLAN.md](../PLAN.md); finished work is in [HISTORY.md](../HISTORY.md). The sections below
were moved here verbatim from the old PLAN.md and ROADMAP.md (ROADMAP.md was removed on
2026-12-15); they are context and evidence, and any status they state is as of their own date.

## Functional PC worker, 27 December 2026

In Machines → 80386 → FreeDOS VGA, select a local boot disk and enable
**Run in background worker**. The setting lasts for this dialog. The worker
owns the functional PC and media. It can pause, step one instruction, stop at
a code address and return a disk copy. Use the regular debugger for synchronous
memory inspection. ACK runs and wired circuits keep their own execution paths.

When you start with a floppy, Controller offers **Change A:** beside **Save
image**. Close open files in DOS first. Choose a 360, 1200 or 1440 KiB
image. The PC waits for the BIOS drive timer, pauses between frames and
resumes if it was running. If the guest wrote to the disk, choose **Cancel**
to save a copy before replacing it. Pausing manually while the motor timer
is active freezes the countdown. Resume and try again. Screen help shows
the name of the last image inserted in this session.

In worker mode, choosing another floppy while a file is still loading
cancels the earlier selection. Reset or Stop cancels a pending confirmation.
Finish or cancel a disk change before stepping. If you release a mouse
button while paused, the PC receives the release when you resume.

The worker queues complete AT keyboard sequences for the Controller screen.
If it cannot accept a new key, the Controller reports the refusal. Release
and press the key again after the guest catches up. Releases for accepted
keys wait in order, even when the keyboard queue fills during Pause.

The worker option separates PC execution from the editor. The independent
**Native blocks** option applies to eligible paged 32-bit code. It does
nothing for the 16-bit prompt. Measure actual block counters before attributing
a speed change to WebAssembly.

For a headless check, supply [the reviewed boot floppy](https://raw.githubusercontent.com/CrispStrobe/brickwright-media-lab/23e7838ab732a5f0a1a2c15ebfe468e1bfe31403/projects/dos-guest-media/freedos-1200.img)
and [the Sieve binary](https://raw.githubusercontent.com/CrispStrobe/brickwright-media-lab/c8dc584d39b69b1ed9f98af69e548d9da3d5b240/projects/x86-benchmarks/native-sieve/SIEVE.BIN).
The probe checks both hashes. NASM assembles a small boot sector for the
second guest so the original binary runs at its normal virtual address with
paging enabled. The two assembly probes require an absolute `BW_NASM`
path and verify the assembled boot sector before execution. NASM 2.16.01
and 3.02 produced identical bytes. Run each command again with `--native`.

```sh
node scripts/verify-386-worker.mjs freedos-1200.img
export BW_NASM="$(command -v nasm)"
node scripts/verify-386-worker.mjs SIEVE.BIN --sieve
node scripts/verify-386-worker.mjs --io
```

The FreeDOS check now changes the disk after DIR and verifies both the
second directory listing and the exported bytes. A new serial number alone
was insufficient. The guest still showed the old directory if the disk
changed while its BIOS motor timer was counting down. The standalone
`--io` check assembles a boot sector with NASM, reads two PS/2 packets
and three COM1 bytes in the guest and compares the bytes in guest RAM.
Both checks passed with the interpreter and with native blocks enabled.

With cw-board `50cba17bb65b`, both Sieve runs halted at 0x10144 with
1,028 primes and sum 3,908,641. One interpreter run took 6.78 seconds.
The native dispatcher retired 61,586 instructions in 20,591 batches and
took 7.71 seconds. Both FreeDOS sessions ran DIR with zero native steps.
These times include BIOS boot, breakpoint and media checks on a shared
Linux host with a simulated frame clock at 4×. They exclude the restart
check. Timings vary with scheduling. Browser input, repaint latency and
packaged WebViews still require measurement.

## Wired lesson checkpoint on 16 December 2026

[CrispWright #2781](https://github.com/CrispStrobe/crispwright/pull/2781)
merged the memory, POST and COM1 lessons. The earlier extracts below
describe the pre-merge state. Continue with the [wired PC tasks](../docs/BREADBOARD-ROADMAP.md#bb-pc)
and [W386 milestones](../docs/TARGET-EMULATOR-PERFORMANCE.md#wired-386dx-breadboard).
Use the edited circuit for each observation. The separate functional PC
remains available for machine-level checks.

## Wired timer interrupt

Open **Machines → 80386 → Circuit → Intel386 DX timer interrupt (IRQ0)**.
Press **Run** on the circuit. The CPU halts with interrupts enabled while
the 8254 counts down. Its OUT0 signal reaches IR0 on the 8259. The CPU
takes vector `0x08`, writes a marker to RAM in the handler and reports
`POST 0x86` after returning. Read both values in the Circuit status bar.

Disconnect the wire from PIT OUT0 to PIC IR0 and run again. The drawn
circuit reports a floating input at `pic.ir0`. Reconnect the wire and
press **Run** to recover. The lesson uses its own ROM and needs no disk.

## Wired graphics and Controller

In Machines, expand **80386**, select **Circuit** and find the fully wired PC.
Choose **VGA** for a disk-free start. Open the circuit and press **Run**.
Click the Controller screen, then press a letter to cycle the eight color
bands. Esc halts the demo. To try the wiring, disconnect W/R# on the VGA
adapter, run again and inspect the fault. Reconnect it before restarting.

For **CGA**, select **Keyboard demo.img** in Controller’s drive selector
and press **Run** in Circuit. Click the screen at `TYPE:` and type a few
letters. The demo also works on VGA. Opening Controller leaves the drives
alone. You can load your own disk on either PC. A diskette takes priority over a supplied
hard disk. Stop before ejecting. Save edited disk images before leaving.
The separate CGA rings circuit still runs its own ROM.

With the pinned dependencies installed and Node 22.15 or newer, run
`node scripts/verify-wired-386dx.mjs` to exercise all six Machines handoffs
and reload the drawings before execution. Append one or more identifiers
such as `i80386dx-irq i80386dx-vga` for a shorter check. This uses the
Circuit scheduler and Controller interfaces without opening a browser.
Use the separate browser probe for layout, focus and file selection.

## Remaining task detail

Use these conditions with the current plan. The historical notes below retain
the state of the earlier proposals.

- Wire PIC and PIT register accesses and timer output, then qualify interrupt acknowledge and ordered bus ownership changes (W386 milestones).
  *Done when:* the corresponding W386 milestones in docs/TARGET-EMULATOR-PERFORMANCE.md are qualified by lessons running on the edited circuit.
- Compare accelerated wired execution with clock stepping, then drive ISA, DOS and protected-mode exercises from the same edited circuit.
  *Done when:* a parity check between clock-stepped and accelerated runs passes, and ISA/DOS/protected-mode lessons use circuit-driven I/O.
- Adopt the cw-board functional PC worker in Machines/Controller after the pin advances; qualify boot, pause, Stop, reset, keyboard, mouse, debugger stops and floppy export.
  *Done when:* the pin includes the worker and each listed interaction has a passing check on the Machines route.
- Prototype Tiny386 as the functional PC backend and evaluate ao486 (W386-14) as a separate RTL target.
  *Done when:* Sieve/TOPBENCH/Whetstone and DOS/ELKS results for browser and native builds are recorded; ao486 interface, licenses and executable fixture evaluated in notes.

<!-- moved verbatim from PLAN.md on 2026-12-15 -->
## 386DX on a breadboard and functional PC

The [wired 386DX milestones](../docs/TARGET-EMULATOR-PERFORMANCE.md#wired-386dx-breadboard)
track W386-00 through W386-14. The supplier lessons now execute the
owned reset ROM, exercise four SRAM lanes and POST, and echo serial
input through a wired COM1 UART. Hosted acceptance passed on the
CrispWright candidate with the exact supplier pins. The combined app PR
remains open.

Next, wire PIC and PIT register accesses and timer output, then qualify
interrupt acknowledge and ordered bus ownership changes. Compare the
accelerated wired region with clock stepping before claiming equivalent
execution. ISA, DOS and protected-mode exercises need the same edited
circuit to drive the guest's I/O.

The functional PC worker on the cw-board integration branch owns CPU, memory
and devices across execution slices. It reports debugger stops, publishes video,
accepts ordered keyboard and PS/2 input, and copies mounted floppy media.
Bring the worker into the functional Machines route after the upstream pin
advances. Qualify boot, pause, Stop, reset, keyboard, mouse, and floppy export
from Controller. While the synchronous 386 route is active, give its debugger
pump the same cooperative wall-time budget as the 8086.

The [functional 386 plan](../docs/TARGET-EMULATOR-PERFORMANCE.md#functional-386-performance)
evaluates Tiny386 with one backend owning CPU, memory, virtual time and
devices. Use Sieve, TOPBENCH, Whetstone and live DOS/ELKS interaction to
qualify speed and compatibility. The CPU-only comparison informs the
experiment. ao486 is a separate RTL-based 486 investigation.

<!-- moved verbatim from ROADMAP.md on 2026-12-15 -->
## 386 machines

- [ ] **Wired 386DX lessons.** The SRAM/POST and byte-level COM1 suppliers
  have landed and CrispWright's hosted browser acceptance passed. Land
  the app integration, including the 8254 and 8259 timer lesson. ISA, DOS, protected
  mode, and parity between clock-stepped and accelerated execution
  remain open. [Wired 386DX roadmap](../docs/TARGET-EMULATOR-PERFORMANCE.md#wired-386dx-breadboard)
- [ ] **Functional 386 PC.** Adopt the cw-board worker in Machines and
  Controller after the upstream pin advances. Qualify keyboard, mouse,
  debugger stops, and floppy export at slice boundaries. Prototype Tiny386
  on the same functional PC route. Compare throughput,
  responsiveness and hardware-facing behavior across browser and native
  builds. [Tiny386 evaluation](../docs/TARGET-EMULATOR-PERFORMANCE.md#tiny386-native-backend-evaluation)
- [ ] **RTL 486.** Evaluate ao486 as its own target, including the interface,
  source licenses and executable fixture. [W386-14](../docs/TARGET-EMULATOR-PERFORMANCE.md#wired-386dx-breadboard)

## Verification of 19 December 2026

Checked on main `cd11d893e` for the PLAN.md "(verify whether done)" audit.

- 386 debugger pump: done in f76cbc71bb (on main). `wireMachineBench` gives `i8086` and `i80386`
  the same `{wallBudgetMs: 8, maxQuantumNs: 1_000_000}`; the test "all 386 machine benches use the
  capped x86 pump" in `test/i80386-debugger-user-paths.test.mjs` pins it. Moved to HISTORY.md.
