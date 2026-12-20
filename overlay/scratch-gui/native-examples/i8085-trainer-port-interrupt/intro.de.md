# Intel 8085 mit Port-E/A und Interrupts

**Sim** wählen und **RUN** schließen. **IN0** betätigen und beobachten,
wie die LED an **OUT0** folgt. **RST 7.5** schließen, um **OUT1**
umzuschalten. Vor dem nächsten Auslösen den Schalter wieder öffnen.
**TRAP** erreicht dieselbe Routine über eine andere Einsprungadresse.
Die Anzeige zeigt den zuletzt angenommenen Interrupt mit seinem Vektor.

Das Programm erlaubt Interrupts, liest Bit 0 von Port $42 mit IN und
verknüpft es mit dem Anzeigebit aus Register B. OUT schreibt beide Bits
zurück. RST 7.5 startet bei $003C. TRAP startet bei $0024 und springt nach
$003C. Die Routine kippt Bit 1 in Register B und führt EI aus. Der nächste
maskierbare Interrupt kann nach RET angenommen werden.

Der Trainer führt Port-E/A und Interrupt-Eingänge auf seine Anschlüsse.
Der 8085-Kern simuliert das Adresslatch intern.
