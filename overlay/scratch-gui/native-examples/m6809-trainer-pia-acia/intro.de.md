# MC6809 mit PIA und seriellem Echo

**Sim** wählen und **RUN** schließen. **PA0** betätigen und die LED an
**PB0** beobachten. Warten, bis **MC6809 ACIA** ein **>** ausgibt.
Ein ASCII-Zeichen senden. Das Programm schickt es an die Konsole zurück.

Das Programm konfiguriert PIA-Port A als Eingang und Bit 0 von Port B
als Ausgang. Es liest PA0 an $A010 und schreibt das Bit nach PB0 an $A012.
Dazwischen prüft es den ACIA-Status an $A000 und sendet empfangene Zeichen
über das Datenregister an $A001 zurück. Die Konsole sendet Bytes an den
ACIA im simulierten Trainer.

RUN öffnen, um die Ausführung anzuhalten. Erneutes Schließen startet den
Monitor ab $F000 und löscht die vorige Ausgabe.
