# CDP1802 COSMAC ELF

**Sim** wählen und **RUN** schließen. **EF1** schließen, um die Q-LED
einzuschalten. EF1 wieder öffnen, um sie auszuschalten. Die Reaktion dauert
einige Befehle. Der Trainer führt zehn Befehle pro simulierter Sekunde aus.

| Adresse | Befehl | Wirkung |
| --- | --- | --- |
| 0000 | BN1 0005 | Bei EF1 = 0 zu REQ springen. |
| 0002 | SEQ | Q setzen. |
| 0003 | BR 0000 | EF1 erneut abfragen. |
| 0005 | REQ | Q löschen. |
| 0006 | BR 0000 | EF1 erneut abfragen. |

**RUN** öffnen, um zu **LOAD** zurückzukehren und R0 auf $0000 zu setzen.
**Ablegen** schreibt das Hex-Byte an die Adresse in R0 und erhöht R0 um eins.
Nacheinander **7B** und **00** ablegen. RUN schließen, um Q mit SEQ zu
setzen und mit IDL zu warten. Die Q-LED leuchtet dann auch bei offenem EF1.
Das Beispiel erneut öffnen, um das gespeicherte Programm wiederherzustellen.
