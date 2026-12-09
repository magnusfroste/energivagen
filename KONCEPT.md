# Energivägen – från sol till mylla

**Mål:** en sak – eleven ska förstå hur energi och kol rör sig genom en näringskedja: från solen
till växten, vidare till djuren och tillbaka till jorden genom nedbrytarna.

**Målgrupp:** biologi åk 4–6 (katalogband 3–6), spelbart från ca 9 år.

**Kärnmekanik:** en ritad scen (gräs och hare, sjö, växt i sol och mörker, kompost, björk) + en
fråga + tre svarskort. Tryck på kortet som passar. Ett fel svar ger en ledtråd och du provar igen
– stjärnan får du när första svaret är rätt. Efter rätt svar kommer en förklaring och en
Nästa-knapp. 15 uppgifter i tre nivåer, 15 stjärnor möjliga.

**Nivåer:**
1. *Vem äter vem?* – producent, konsument, energi som blir värme, kedjan i sjön, toppkonsumenten.
2. *Fotosyntes och cellandning* – vad växten behöver, syret, cellandningen, växter andas på natten,
   kolets kretslopp.
3. *Nedbrytare, kretslopp och anpassningar* – nedbrytarna, kompostens värme, kaktusen,
   fjärilens kamouflage, biologisk mångfald.

**5-minuterssession:** 15 frågor à ca 20 sekunder, två korta nivåpauser, en slutskärm med stjärnor.

**Belöning barnet kan berätta om:** "Jag vet varför det finns färre rävar än harar och vart kolet
i ett löv tar vägen."

**Vad barnet lär:** producenter, konsumenter och nedbrytare; att energi går förlorad som värme i
varje steg; fotosyntes och cellandning; kolets kretslopp; anpassningar och biologisk mångfald.

**Lgr22:** BI.4-6.1.2 "Näringskedjor och kretslopp i närmiljön. Djurs, växters och svampars samspel
med varandra och hur några miljöfaktorer påverkar dem. Fotosyntes och cellandning." BI.4-6.1.1
"Biologisk mångfald och organismers anpassningar till miljön."

**Källor:** Skolverkets kursplan i biologi (Lgr22); Naturhistoriska riksmuseet och Naturvårdsverket –
skolmaterial om näringskedjor, fotosyntes och biologisk mångfald.

**Varför iPad:** allt ritas i SVG (inga bildfiler, inga CDN), kort ≥72 px, röst som mp3 med omni,
ljudreglage, respekterar prefers-reduced-motion. Bildtexterna namnger scenen, aldrig svaret.

**Testplan (mätbar):**
- 1024×768, 390×664, 375×629, 320×568: `scrollWidth-innerWidth = 0`; Nästa går alltid att nå
  (spelytan rullar om den inte ryms).
- Hela sessionen spelad med touch-event: 15 frågor, stjärnor räknas, fel svar ger ledtråd och nytt
  försök, nivå- och slutskärm fungerar.
- Dubbeltryck: ett andra tryck inom 450 ms räknas inte – inget blint svar, ingen överhoppad
  förklaring, ett dubbeltryck på fel kort är ett fel.
- Kottens 80×80-hörn uppe till vänster tomt på varje skärm.
- Alla repliker har mp3 (omni), `grep -c speechSynthesis` = 0.
- `node verify.cjs` grönt, inklusive faktakontroller av varje rätt svar.
