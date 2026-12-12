# Energivägen – från sol till mylla

Vem äter vem, och vart tar energin vägen? Bild, fråga och tre kort: näringskedjor, fotosyntes, cellandning och kretslopp i femton uppgifter i tre nivåer, biologi åk 4–6.

![Energivägen – från sol till mylla](public/kort.png)

**Spela:** https://energivagen.skolappar.org · **På Skolappar:** [skolappar.org/app/energivagen](https://www.skolappar.org/app/energivagen) · öppen källkod (MIT)

## Om appen

Energivägen tränar näringskedjan och kretsloppet i närmiljön i femton ritade scener, med en fråga och tre svarskort per uppgift. Nivå 1 – Vem äter vem: producenter, konsumenter och toppkonsumenter, att bara en liten del av energin går vidare till nästa led (resten blir värme), ordningen i en kedja och vad som händer när en art försvinner. Nivå 2 – Från sol till socker: fotosyntesen (koldioxid + vatten + ljus blir socker + syre), cellandningen (socker + syre blir energi + koldioxid), att växter andas dygnet runt och hur kolet vandrar i kretsloppet. Nivå 3 – Myllan och mångfalden: nedbrytare, värmen i en kompost, kaktusens och fjärilens anpassningar och varför biologisk mångfald gör ekosystemet stadigare.

Rätt svar på första försöket ger en stjärna; fel svar kostar ingenting – eleven får en ledtråd, ser vilket kort som var rätt och försöker igen. Efter varje svar kommer en förklaring som skrivs och läses upp, och eleven trycker själv på Nästa när den har läst klart. Frågorna är upplästa med inbyggda ljudfiler (röst: omni) och det finns en tydlig av/på-knapp för ljudet.

Appen fungerar utan ljud, kräver inget konto och har inga länkar ut. Fakta bygger på Skolverkets kursplan i biologi (Lgr22) och material från Naturvårdsverket och Naturhistoriska riksmuseet; källorna anges i appens vuxenruta tillsammans med de ordagranna kunskapskraven.

## Läroplanen

Energivägen följer Lgr22 och tränar det här centrala innehållet:

- **Biologi, åk 4–6 – Natur och miljö:** Vad liv är och hur livets utveckling kan förklaras med evolutionsteorin. Biologisk mångfald och organismers anpassningar till miljön. (BI.4-6.1.1)
- **Biologi, åk 4–6 – Natur och miljö:** Näringskedjor och kretslopp i närmiljön. Djurs, växters och svampars samspel med varandra och hur några miljöfaktorer påverkar dem. Fotosyntes och cellandning. (BI.4-6.1.2)

## Om Skolappar

Energivägen är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Energivägen körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
