# Intel 8085 mit Adresslatch und SRAM

1. **Sim** wählen. **ALE link** geschlossen lassen und **RUN** schließen.
2. Die grüne LED leuchtet, sobald die CPU $22 von $2001 zurückliest. Die
   Busanzeige zeigt $11 an SRAM-Adresse $2000 und $22 an $2001.
3. Auf **HLT** in der Anzeige warten. **RST 7.5** schließen, um bei $003C
   fortzufahren. Die gelbe LED leuchtet. **TRAP** führt zu $0024 und
   schaltet die LED aus. Vor dem nächsten Auslösen den Schalter öffnen.
4. Das Beispiel erneut öffnen, um das SRAM neu zu laden. **ALE link**
   vor RUN öffnen. Das Latch hält nun das alte Adressbyte. Die
   Schreibzugriffe erreichen $2000 und $2001 nicht, und die LED bleibt aus.

Die blauen Leitungen AD0–AD7 führen das untere Adressbyte, solange ALE
aktiv ist. Beim Abfallen von ALE hält der 74HC373 die Adresse an den
orangefarbenen Leitungen fest. AD0–AD7 übertragen danach Daten, während
das SRAM dieselbe Adresse sieht.

Das SRAM enthält ab $0000 das Programm. Ein 74HC32 wählt das SRAM
aktiv-low, wenn A15 und IO/M beide low sind. Ein Schreibzugriff auf
$8000 lässt den Programmspeicher unverändert. Nach erfolgreichem
Rücklesen schaltet Port $42 die LED ein.

Die Schaltung verlangsamt die Busphasen für Messungen mit dem Oszilloskop.

Bei einem Interrupt legt der 8085 die Adresse nach HLT auf dem Stack
im SRAM ab. RET kehrt zu dieser Adresse zurück. Die Routinen schreiben
jeweils eine Markierung nach $2002 oder $2003. Die Schleife wartet danach
mit EI und HLT auf den nächsten Interrupt.
