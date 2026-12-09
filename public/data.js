/* Energivägen – näringskedjor, fotosyntes, cellandning och kretslopp.
   Biologi åk 4–6 (Lgr22 BI.4-6.1.2, BI.4-6.1.1). 15 uppgifter i tre nivåer.
   All text som appen säger står här, så mp3.py kan spela in exakt samma meningar. */
(function () {
  var NIVAER = [
    { intro: "Nivå ett. Vem äter vem? Titta på bilden och välj rätt svar." },
    { intro: "Nivå två. Fotosyntes och cellandning. Hur får växter och djur energi?" },
    { intro: "Nivå tre. Nedbrytare, kretslopp och anpassningar. Kluriga frågor." }
  ];

  var U = [
    { niva: 1, ritning: "solgras",
      fraga: "Vad är gräset i en näringskedja?",
      alt: ["En producent som gör sin egen mat", "En konsument som äter djur", "En nedbrytare som förmultnar"], r: 0,
      forklaring: "Växter är producenter. Med hjälp av solenergi bygger de socker av koldioxid och vatten i fotosyntesen, och då blir de mat åt andra." },
    { niva: 1, ritning: "hare",
      fraga: "En hare äter gräs. Vad kallas haren i näringskedjan?",
      alt: ["Producent", "Konsument", "Nedbrytare"], r: 1,
      forklaring: "Den som äter någon annan kallas konsument. Haren är en förstahandskonsument, för den äter växter. Räven som äter haren är en andrahandskonsument." },
    { niva: 1, ritning: "rav",
      fraga: "Vad händer med energin när räven äter haren?",
      alt: ["Den försvinner helt", "En del går vidare, resten blir värme", "Den blir dubbelt så stor"], r: 1,
      forklaring: "Vid varje steg i näringskedjan försvinner mycket energi som värme. Därför krävs det många harar för att föda få rävar, och en kedja har sällan fler än fyra eller fem steg." },
    { niva: 1, ritning: "pil",
      fraga: "I en sjö finns plankton, mört och gädda. Vilken ordning är rätt?",
      alt: ["Gädda, mört, plankton", "Plankton, mört, gädda", "Mört, plankton, gädda"], r: 1,
      forklaring: "Näringskedjan börjar med plankton. De små växtplanktonen gör sin egen mat med ljuset. Mörten äter plankton och gäddan äter mört. Pilarna visar vart energin tar vägen." },
    { niva: 1, ritning: "topp",
      fraga: "Vad händer om rävarna i skogen försvinner?",
      alt: ["Hararna blir fler och gräset minskar", "Ingenting alls händer", "Gräset blir större och starkare"], r: 0,
      forklaring: "Räven är en toppkonsument som håller nere antalet harar. Utan rävar blir hararna fler, och då äter de mer gräs. Alla led i en näringskedja påverkar varandra." },

    { niva: 2, ritning: "fotosyntes",
      fraga: "Vad behöver växten för att göra socker i fotosyntesen?",
      alt: ["Syre och socker", "Koldioxid, vatten och ljus", "Kväve och mull"], r: 1,
      forklaring: "I fotosyntesen tar växten upp koldioxid genom bladen och vatten genom rötterna. Med hjälp av solljus bygger den socker, som är växtens mat och byggsten." },
    { niva: 2, ritning: "syre",
      fraga: "Vad bildas i fotosyntesen förutom socker?",
      alt: ["Syre", "Koldioxid", "Bara vattenånga"], r: 0,
      forklaring: "När växten bygger socker blir syre kvar, och det släpper växten ut i luften. Det syret andas vi och djuren. Därför är växterna livsviktiga för allt som andas." },
    { niva: 2, ritning: "cellandning",
      fraga: "Vad gör cellandningen i kroppen?",
      alt: ["Gör socker av ljus", "Bryter ner socker med syre och ger energi", "Gör koldioxid till syre"], r: 1,
      forklaring: "I cellandningen möter sockret syre inne i cellerna och bryts ner. Då frigörs energi som kroppen kan använda, och koldioxid bildas som vi andas ut." },
    { niva: 2, ritning: "vaxterandas",
      fraga: "Andas växter på natten?",
      alt: ["Nej, bara på dagen", "Ja, cellandningen pågår dygnet runt", "Bara när det regnar"], r: 1,
      forklaring: "Fotosyntesen behöver ljus, men cellandningen pågår hela dygnet. På natten andas växten precis som vi: syre in och koldioxid ut." },
    { niva: 2, ritning: "krets",
      fraga: "Var tar kolet i ett dött löv vägen?",
      alt: ["Det försvinner för alltid", "Nedbrytarna gör om det till koldioxid och jord", "Det blir sand"], r: 1,
      forklaring: "Nedbrytarna äter och bryter ner lövet. Kolet hamnar delvis i jorden och delvis i luften som koldioxid, som växterna sedan använder igen. Kolet går runt i ett kretslopp." },

    { niva: 3, ritning: "mask",
      fraga: "Vilka är nedbrytarna i skogen?",
      alt: ["Rävar och ugglor", "Maskar, svampar och bakterier", "Gräs och träd"], r: 1,
      forklaring: "Maskar, svampar och bakterier lever av döda växter och djur. De bryter ner löven till mull, så att näringen kan användas av nya växter." },
    { niva: 3, ritning: "kompost",
      fraga: "Varför blir en kompost varm inuti?",
      alt: ["Maskarna värmer den", "Bakterier bryter ner rester och bildar värme", "Solen ligger kvar i jorden"], r: 1,
      forklaring: "När bakterier bryter ner matrester frigörs energi, och en del av den blir värme. En kompost som arbetar rätt kan bli riktigt varm inuti." },
    { niva: 3, ritning: "kaktus",
      fraga: "Kaktusen har tjock stam och taggar i stället för blad. Varför?",
      alt: ["För att skrämma fåglar", "För att spara vatten i ett torrt klimat", "För att växa snabbare"], r: 1,
      forklaring: "Kaktusen lever där det är torrt. Den lagrar vatten i den tjocka stammen, och taggarna släpper ut mycket mindre vatten än breda blad skulle göra. Det är en anpassning." },
    { niva: 3, ritning: "bjork",
      fraga: "Varför är fjärilen svår att se på björkstammen?",
      alt: ["Den är kamouflerad med fläckiga vingar", "Den luktar som björk", "Den sitter alltid still"], r: 0,
      forklaring: "Fjärilens fläckiga vingar smälter in mot björkens bark. Det kallas kamouflage och skyddar den mot fåglar. De fjärilar som syns bäst blir lättast uppätna." },
    { niva: 3, ritning: "mangfald",
      fraga: "Varför är det bra att det finns många olika arter i ett ekosystem?",
      alt: ["Då blir det fler djur att jaga", "Arterna klarar förändringar bättre tillsammans", "Då behövs inga växter"], r: 1,
      forklaring: "Med många arter finns flera vägar för näring och energi. Om en art slås ut kan en annan ta dess plats, och hela ekosystemet står stadigare. Det kallas biologisk mångfald." }
  ];

  window.NV = {
    UPPGIFTER: U,
    NIVAER: NIVAER,
    RATT: "Rätt!",
    FEL1: "Nästan. Tänk på vem som äter vem och var energin tar vägen, och prova igen.",
    FEL2: "Inte riktigt. Rätt svar pulserar nu.",
    NIVA_KLAR: "Snyggt! Nu går vi vidare till nästa nivå.",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan näringskedjor och kretslopp – solen ger energi, växterna bygger mat och nedbrytarna lämnar tillbaka."
  };
})();
