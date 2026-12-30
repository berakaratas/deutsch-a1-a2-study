// Goethe A1 biçiminde özgün alıştırma setleri.
// s: ses metni [konuşan, cümle] (f = kadın, m = erkek) · q: soru · o: seçenekler · a: doğru seçenek (0'dan başlar) · w: açıklama
// Richtig/Falsch sorularında o yoktur: a 0 = Richtig, 1 = Falsch
window.EXAM_SETS = (window.EXAM_SETS || []).concat([
  {
    id: "a1_1", level: "A1", title: "Set 1",
    hoeren: [
      { items: [
        { s: [["f", "Entschuldigung, was kostet der Pullover hier?"], ["m", "Der blaue? Der kostet 29 Euro. Aber der grüne hier ist im Angebot, nur 19 Euro."], ["f", "Schön! Dann nehme ich den grünen."]],
          q: "Was bezahlt die Frau?", o: ["29 Euro", "19 Euro", "90 Euro"], a: 1, w: "Mavi kazak 29 euro, ama kadın indirimdeki yeşili alıyor: \"nur 19 Euro\". İlk duyduğun sayı çoğu zaman tuzaktır." },
        { s: [["m", "Hallo Lisa, wie kommst du morgen zur Arbeit? Mit dem Auto?"], ["f", "Nein, mein Auto ist kaputt. Und mit dem Bus dauert es so lange. Ich fahre mit dem Fahrrad."]],
          q: "Wie fährt Lisa zur Arbeit?", o: ["🚗 Mit dem Auto", "🚌 Mit dem Bus", "🚲 Mit dem Fahrrad"], a: 2, w: "Araba bozuk, otobüs uzun sürüyor. Kararı son cümlede: \"Ich fahre mit dem Fahrrad.\"" },
        { s: [["f", "Was möchten Sie trinken?"], ["m", "Haben Sie Apfelsaft?"], ["f", "Nein, leider nicht mehr. Nur Orangensaft oder Wasser."], ["m", "Dann bitte ein Wasser."]],
          q: "Was trinkt der Mann?", o: ["🍎 Apfelsaft", "🍊 Orangensaft", "💧 Wasser"], a: 2, w: "Elma suyu bitmiş; adam sonunda \"Dann bitte ein Wasser\" diyor." },
        { s: [["f", "Praxis Doktor Klein, guten Tag."], ["m", "Guten Tag, ich brauche einen Termin. Geht es am Montag?"], ["f", "Am Montag ist leider alles voll. Am Mittwoch um halb neun?"], ["m", "Ja, das passt gut."]],
          q: "Wann ist der Termin?", o: ["Montag, 8:30 Uhr", "Mittwoch, 8:30 Uhr", "Mittwoch, 9:30 Uhr"], a: 1, w: "Pazartesi dolu. \"Halb neun\" 8:30 demektir, 9:30 değil." },
        { s: [["m", "Entschuldigung, wo finde ich Frau Berger?"], ["f", "Frau Berger? Zimmer 214. Das ist im zweiten Stock, gleich links."], ["m", "Zimmer 214, danke!"]],
          q: "Welche Zimmernummer hat Frau Berger?", o: ["204", "214", "240"], a: 1, w: "\"Zweihundertvierzehn\" = 214. vierzehn (14) ile vierzig (40) farkına dikkat." },
        { s: [["f", "Was machst du am Samstag, Jan? Gehen wir ins Kino?"], ["m", "Am Samstag habe ich Fußball. Aber am Abend koche ich mit Freunden. Komm doch auch!"], ["f", "Gern! Kochen macht mir Spaß."]],
          q: "Was machen die Frau und Jan am Samstagabend?", o: ["🎬 Sie gehen ins Kino.", "⚽ Sie spielen Fußball.", "🍳 Sie kochen."], a: 2, w: "Soru akşamı soruyor: \"am Abend koche ich mit Freunden\" ve kadın \"Gern!\" diyor." }
      ]},
      { items: [
        { s: [["f", "Liebe Kundinnen und Kunden, unser Geschäft schließt in zehn Minuten. Bitte gehen Sie jetzt zur Kasse. Morgen sind wir ab neun Uhr wieder für Sie da."]],
          q: "Die Kunden sollen jetzt bezahlen.", a: 0, w: "\"Bitte gehen Sie jetzt zur Kasse\" = şimdi kasaya gidin, yani ödeme yapın." },
        { s: [["m", "Achtung an Gleis 5. Der Zug nach Hamburg, Abfahrt 14 Uhr 20, fährt heute von Gleis 8."]],
          q: "Der Zug nach Hamburg fährt heute von Gleis 5.", a: 1, w: "Anons 5. perondakilere yapılıyor ama tren bugün 8. perondan kalkıyor." },
        { s: [["f", "Der kleine Paul, vier Jahre alt, sucht seine Mutter. Er trägt eine rote Jacke. Frau Sommer, bitte kommen Sie zur Information im Erdgeschoss."]],
          q: "Frau Sommer soll zur Information gehen.", a: 0, w: "Anne Bayan Sommer; \"bitte kommen Sie zur Information\" deniyor." },
        { s: [["m", "Meine Damen und Herren, wir landen in zwanzig Minuten in Frankfurt. Das Wetter dort ist schlecht: Es regnet und wir haben 11 Grad."]],
          q: "In Frankfurt scheint die Sonne.", a: 1, w: "\"Es regnet\" — yağmur yağıyor, güneş yok." }
      ]},
      { items: [
        { s: [["f", "Hallo Tim, hier ist Mama. Ich bin noch im Büro. Kannst du bitte Brot und Milch kaufen? Käse haben wir noch. Danke, bis später!"]],
          q: "Was soll Tim kaufen?", o: ["Brot und Milch", "Brot und Käse", "Milch und Käse"], a: 0, w: "\"Käse haben wir noch\" = peynir var, almaya gerek yok." },
        { s: [["m", "Guten Tag, Frau Aydin, hier ist die Autowerkstatt Maier. Ihr Auto ist fertig. Sie können es heute bis 18 Uhr abholen. Morgen ist geschlossen."]],
          q: "Wann kann Frau Aydin das Auto abholen?", o: ["Heute", "Morgen", "Übermorgen"], a: 0, w: "\"Heute bis 18 Uhr\". Yarın kapalı." },
        { s: [["f", "Hi Marco, hier ist Eva. Wir treffen uns nicht am Bahnhof, sondern direkt vor dem Theater. Um sieben, ja? Bis dann!"]],
          q: "Wo treffen sich Eva und Marco?", o: ["Am Bahnhof", "Vor dem Theater", "Bei Eva zu Hause"], a: 1, w: "\"nicht …, sondern …\" kalıbı: istasyonda değil, tiyatronun önünde." },
        { s: [["m", "Hallo, hier ist Peter. Ich kann heute nicht zum Deutschkurs kommen. Ich bin nicht krank, aber mein Sohn hat Fieber und ich muss zu Hause bleiben."]],
          q: "Warum kommt Peter nicht zum Kurs?", o: ["Er ist krank.", "Er muss arbeiten.", "Sein Kind ist krank."], a: 2, w: "\"Ich bin nicht krank, aber mein Sohn hat Fieber\" — hasta olan oğlu." },
        { s: [["f", "Sie haben die Nummer der Sprachschule Berlin gewählt. Unser Büro ist jetzt geschlossen. Sie erreichen uns von Montag bis Donnerstag von 9 bis 16 Uhr. Am Freitag nur bis 12 Uhr."]],
          q: "Bis wann ist das Büro am Freitag geöffnet?", o: ["Bis 9 Uhr", "Bis 12 Uhr", "Bis 16 Uhr"], a: 1, w: "16:00 pazartesi-perşembe için. Cuma: \"nur bis 12 Uhr\"." }
      ]}
    ],
    lesen: [
      { texts: [
          { h: "E-Mail von Julia", b: "Hallo Sevda,\n\nvielen Dank für deine E-Mail! Ich komme am Freitag nach Köln und bleibe bis Sonntag. Mein Zug kommt um 17:45 Uhr an. Kannst du mich vom Bahnhof abholen? Am Samstag möchte ich gern den Dom sehen und am Abend lade ich dich zum Essen ein.\n\nBis bald\nJulia" },
          { h: "Nachricht vom Vermieter", b: "Liebe Mieterinnen und Mieter,\n\nam Dienstag, 12. März, gibt es von 8 bis 13 Uhr kein warmes Wasser im Haus. Wir reparieren die Heizung. Kaltes Wasser haben Sie die ganze Zeit. Haben Sie Fragen? Dann rufen Sie mich bitte an: 0221 / 45 67 80.\n\nIhr Hausmeister\nK. Lorenz" }
        ],
        items: [
          { ti: 0, q: "Julia bleibt eine Woche in Köln.", a: 1, w: "Cumadan pazara kadar (\"bis Sonntag\") kalıyor, bir hafta değil." },
          { ti: 0, q: "Sevda soll zum Bahnhof kommen.", a: 0, w: "\"Kannst du mich vom Bahnhof abholen?\" = beni gardan alır mısın?" },
          { ti: 0, q: "Julia möchte das Essen am Samstag bezahlen.", a: 0, w: "\"lade ich dich zum Essen ein\" — einladen, yemeği onun ısmarlayacağı anlamına gelir." },
          { ti: 1, q: "Am Dienstagvormittag gibt es kein Wasser.", a: 1, w: "Yalnızca sıcak su yok: \"Kaltes Wasser haben Sie die ganze Zeit.\"" },
          { ti: 1, q: "Bei Fragen kann man Herrn Lorenz anrufen.", a: 0, w: "\"Dann rufen Sie mich bitte an\" ve altında K. Lorenz imzası var." }
        ]},
      { items: [
        { q: "Sie suchen eine kleine Wohnung im Zentrum. Sie haben kein Auto.", ads: ["Schöne 4-Zimmer-Wohnung am Stadtrand, 110 m², Garage, ruhig, Bus nur zweimal am Tag.", "1-Zimmer-Apartment, 32 m², Stadtmitte, U-Bahn direkt vor der Tür, 480 € warm."], a: 1, w: "Küçük + merkez + arabasız: 32 m², Stadtmitte, U-Bahn." },
        { q: "Sie möchten am Sonntag mit Ihren Kindern schwimmen gehen.", ads: ["Stadtbad: Mo–Sa 7–21 Uhr. Kurse für Erwachsene. Sonntag geschlossen.", "Familienbad Aqua: täglich 10–20 Uhr, großes Kinderbecken, Kinder unter 6 frei."], a: 1, w: "\"täglich\" pazarı da kapsar; diğeri pazar kapalı." },
        { q: "Sie arbeiten bis 18 Uhr und möchten danach Deutsch lernen.", ads: ["Deutsch am Abend: A1–B1, Di und Do 18:30–20:00 Uhr, Volkshochschule.", "Intensivkurs Deutsch: Mo–Fr 9–13 Uhr, kleine Gruppen."], a: 0, w: "18:30'da başlayan akşam kursu işten sonrasına uyar." },
        { q: "Sie möchten ein billiges, gebrauchtes Fahrrad kaufen.", ads: ["Rad-Profi: Neue Modelle 2026! E-Bikes ab 1.900 €.", "Flohmarkt am Rathaus: Kleidung, Bücher, alte Fahrräder. Jeden Samstag ab 8 Uhr."], a: 1, w: "gebraucht = ikinci el. Bit pazarında \"alte Fahrräder\" var." },
        { q: "Sie wollen wissen: Wie wird das Wetter morgen in Wien?", ads: ["www.wien-hotels.example – Zimmer, Preise, Stadtplan", "www.wetter-heute-morgen.example – Regen oder Sonne? Alle Städte in Europa"], a: 1, w: "Hava durumu bilgisi \"Regen oder Sonne?\" yazan sitede." }
      ]},
      { items: [
        { h: "An der Tür der Arztpraxis", b: "Praxis geschlossen vom 1. bis 14. August.\nIn dringenden Fällen: Dr. Haas, Marktplatz 3.", q: "Am 10. August kann man zu Dr. Haas gehen.", a: 0, w: "Muayenehane 1–14 Ağustos kapalı; acil durumda Dr. Haas'a gidilir." },
        { h: "Im Supermarkt", b: "Heute alles Obst 20 % billiger!\nGemüse: normale Preise.", q: "Tomaten und Kartoffeln kosten heute weniger.", a: 1, w: "İndirim yalnızca meyvede (Obst). Domates ve patates sebze (Gemüse)." },
        { h: "Im Treppenhaus", b: "Bitte keine Fahrräder und Kinderwagen vor die Tür stellen!\nPlatz ist im Keller.", q: "Fahrräder soll man in den Keller stellen.", a: 0, w: "\"Platz ist im Keller\" = yer bodrumda." },
        { h: "In der Sprachschule", b: "Der Kurs A1 bei Frau Winter ist heute nicht in Raum 12, sondern in Raum 7.", q: "Der Kurs fällt heute aus.", a: 1, w: "Kurs iptal değil, yalnızca sınıf değişti." },
        { h: "Am Fahrkartenautomaten", b: "Automat defekt.\nFahrkarten bekommen Sie im Bus beim Fahrer.", q: "Man kann die Fahrkarte im Bus kaufen.", a: 0, w: "Otomat bozuk; bilet şoförden alınıyor." }
      ]}
    ],
    schreiben: { form: "form_library", tasks: ["w_a1_courseabsage"] }
  },

  {
    id: "a1_2", level: "A1", title: "Set 2",
    hoeren: [
      { items: [
        { s: [["m", "Wann fährt der nächste Zug nach Bremen?"], ["f", "Um 10 Uhr 15 fährt ein Zug, aber der ist schon weg. Der nächste fährt um 11 Uhr 05."]],
          q: "Wann fährt der Zug?", o: ["10:15 Uhr", "11:05 Uhr", "11:50 Uhr"], a: 1, w: "10:15 treni kaçmış; sıradaki \"elf Uhr fünf\" = 11:05." },
        { s: [["f", "Was ist denn los? Hast du Kopfschmerzen?"], ["m", "Nein, der Kopf ist in Ordnung. Aber mein Bauch tut so weh. Ich habe zu viel Kuchen gegessen."]],
          q: "Was tut dem Mann weh?", o: ["Der Kopf", "Der Bauch", "Der Zahn"], a: 1, w: "\"mein Bauch tut so weh\" = karnım çok ağrıyor." },
        { s: [["f", "Was ist deine Schwester von Beruf? Ist sie auch Lehrerin?"], ["m", "Nein, nur ich bin Lehrer. Meine Schwester arbeitet im Krankenhaus. Sie ist Ärztin."]],
          q: "Was ist die Schwester von Beruf?", o: ["Lehrerin", "Ärztin", "Verkäuferin"], a: 1, w: "Öğretmen olan erkeğin kendisi; kız kardeşi \"Ärztin\"." },
        { s: [["m", "Schenken wir Anna Blumen zum Geburtstag?"], ["f", "Blumen bekommt sie immer. Vielleicht ein Buch?"], ["m", "Sie liest nicht gern. Aber sie hört viel Musik. Wir kaufen Konzertkarten!"], ["f", "Super Idee!"]],
          q: "Was schenken sie Anna?", o: ["💐 Blumen", "📖 Ein Buch", "🎫 Konzertkarten"], a: 2, w: "Çiçek ve kitap elendi; ikisi de konser biletinde anlaştı." },
        { s: [["f", "Entschuldigung, wie komme ich zur Post?"], ["m", "Gehen Sie geradeaus bis zur Ampel und dann rechts. Die Post ist neben der Bank."]],
          q: "Wo ist die Post?", o: ["Neben der Bank", "Neben der Schule", "Links an der Ampel"], a: 0, w: "\"neben der Bank\"; ışıklardan sağa dönülüyor, sola değil." },
        { s: [["f", "Guten Tag, ich möchte ein Zimmer für drei Nächte."], ["m", "Gern. Einzelzimmer oder Doppelzimmer?"], ["f", "Ein Doppelzimmer. Mein Mann kommt auch. Unsere Tochter bleibt bei der Oma."]],
          q: "Wie viele Personen kommen ins Hotel?", o: ["Eine Person", "Zwei Personen", "Drei Personen"], a: 1, w: "Kadın + eşi = iki kişi. Kızları büyükannede. \"Drei\" gece sayısıdır." }
      ]},
      { items: [
        { s: [["f", "Achtung, liebe Fahrgäste! Wegen einer Baustelle fährt die U-Bahn-Linie 3 heute nicht. Bitte nehmen Sie den Bus Nummer 30."]],
          q: "Die Fahrgäste sollen mit dem Bus fahren.", a: 0, w: "U3 çalışmıyor: \"Bitte nehmen Sie den Bus\"." },
        { s: [["m", "Verehrte Gäste, das Frühstück gibt es heute nicht im Restaurant, sondern im Garten. Wir wünschen Ihnen einen guten Appetit."]],
          q: "Heute gibt es kein Frühstück.", a: 1, w: "Kahvaltı var, ama bahçede." },
        { s: [["f", "Heute im Angebot: ein Kilo Bananen für nur 99 Cent! Das Angebot gilt nur heute. Sie finden die Bananen direkt am Eingang."]],
          q: "Die Bananen sind morgen teurer.", a: 0, w: "\"Das Angebot gilt nur heute\" — yarın normal fiyata döner." },
        { s: [["m", "Der Fahrer des Autos mit dem Kennzeichen K AB 512, bitte kommen Sie sofort zum Parkplatz. Ihr Licht ist noch an."]],
          q: "Das Auto ist kaputt.", a: 1, w: "Araba bozuk değil, yalnızca farı açık kalmış." }
      ]},
      { items: [
        { s: [["f", "Hallo Herr Demir, hier ist die Zahnarztpraxis. Ihr Termin morgen um 10 Uhr geht leider nicht. Können Sie um 14 Uhr kommen? Bitte rufen Sie uns zurück."]],
          q: "Was soll Herr Demir tun?", o: ["Um 10 Uhr kommen", "Zurückrufen", "Eine E-Mail schreiben"], a: 1, w: "\"Bitte rufen Sie uns zurück\" = bizi geri arayın." },
        { s: [["m", "Hi Nina, hier ist Olaf. Ich habe dein Handy gefunden! Es war nicht im Auto, es lag in meiner Küche. Ich bringe es dir heute Abend."]],
          q: "Wo war das Handy?", o: ["Im Auto", "In der Küche", "Im Büro"], a: 1, w: "\"nicht im Auto, es lag in meiner Küche\"." },
        { s: [["f", "Hallo Papa, ich bin's, Laura. Ich bin gut in Rom angekommen. Das Hotel ist klein, aber sehr schön. Leider regnet es. Das Essen ist fantastisch!"]],
          q: "Was findet Laura nicht gut?", o: ["Das Hotel", "Das Essen", "Das Wetter"], a: 2, w: "\"Leider regnet es\" — leider her zaman olumsuz bilgiyi haber verir." },
        { s: [["m", "Guten Tag, hier ist Möbel Schneider. Ihr neuer Tisch ist da. Wir bringen ihn am Donnerstag zwischen 8 und 12 Uhr. Die Stühle kommen erst nächste Woche."]],
          q: "Was kommt am Donnerstag?", o: ["Der Tisch", "Die Stühle", "Der Tisch und die Stühle"], a: 0, w: "Perşembe yalnızca masa; sandalyeler \"erst nächste Woche\"." },
        { s: [["f", "Hallo Ben, hier ist Sofia. Meine neue Telefonnummer ist null eins sieben eins, sechsunddreißig, fünfundvierzig, zweiundneunzig. Ich wiederhole: null eins sieben eins, sechsunddreißig, fünfundvierzig, zweiundneunzig. Ruf mich an!"]],
          q: "Wie ist Sofias Nummer?", o: ["0171 63 45 92", "0171 36 54 92", "0171 36 45 92"], a: 2, w: "Almancada önce birler söylenir: sechsunddreißig = 36, fünfundvierzig = 45." }
      ]}
    ],
    lesen: [
      { texts: [
          { h: "E-Mail vom Sportverein", b: "Lieber Herr Yildiz,\n\nherzlich willkommen im Sportverein Grünau! Ihr erstes Training ist am Mittwoch um 19 Uhr in der Sporthalle in der Parkstraße. Bitte bringen Sie Sportschuhe und ein Handtuch mit. Wasser bekommen Sie bei uns kostenlos. Der erste Monat kostet nichts, danach zahlen Sie 15 Euro im Monat.\n\nSportliche Grüße\nAnke Roth" },
          { h: "Nachricht von Tobias", b: "Hi Aylin,\n\nich kann heute doch nicht zu deiner Party kommen. Meine Chefin ist krank und ich muss länger arbeiten. Das tut mir wirklich leid! Dein Geschenk habe ich schon. Hast du morgen Nachmittag Zeit? Dann komme ich kurz vorbei und bringe es dir.\n\nLiebe Grüße\nTobias" }
        ],
        items: [
          { ti: 0, q: "Herr Yildiz soll Wasser mitbringen.", a: 1, w: "Su ücretsiz veriliyor; getirmesi gereken spor ayakkabısı ve havlu." },
          { ti: 0, q: "Im ersten Monat ist das Training kostenlos.", a: 0, w: "\"Der erste Monat kostet nichts\" = kostenlos." },
          { ti: 1, q: "Tobias ist krank.", a: 1, w: "Hasta olan şefi (Chefin); Tobias daha uzun çalışacak." },
          { ti: 1, q: "Tobias hat ein Geschenk für Aylin.", a: 0, w: "\"Dein Geschenk habe ich schon.\"" },
          { ti: 1, q: "Tobias möchte Aylin morgen besuchen.", a: 0, w: "\"morgen Nachmittag … komme ich kurz vorbei\" — vorbeikommen = uğramak." }
        ]},
      { items: [
        { q: "Sie möchten heute Abend warm essen und haben wenig Geld.", ads: ["Restaurant Schlossblick: Feine Küche, 5-Gänge-Menü 89 €. Bitte reservieren.", "Imbiss Ali: Döner, Pizza, Suppen ab 4 €. Täglich 11–23 Uhr."], a: 1, w: "Ucuz ve akşam açık: Imbiss, 4 eurodan başlıyor." },
        { q: "Ihr Computer ist kaputt. Sie brauchen schnell Hilfe.", ads: ["PC-Doktor: Reparatur in 24 Stunden, wir kommen auch zu Ihnen nach Hause.", "Computerkurs für Anfänger: Word und Excel, Start im Oktober."], a: 0, w: "Tamir (Reparatur) 24 saatte; diğeri kurs." },
        { q: "Sie suchen Arbeit, aber nur am Wochenende.", ads: ["Bäckerei sucht Verkäufer/in, Mo–Fr 6–14 Uhr.", "Café am See: Kellner/in für Samstag und Sonntag gesucht."], a: 1, w: "Samstag und Sonntag = hafta sonu." },
        { q: "Sie möchten von Berlin nach München fahren. Es soll billig sein. Zeit haben Sie genug.", ads: ["Flug Berlin–München: 1 Stunde 10 Minuten, ab 129 €.", "Bus Berlin–München: 8 Stunden, ab 19 €."], a: 1, w: "Ucuzluk önemli, süre değil: 19 euroluk otobüs." },
        { q: "Ihre Tochter ist 7 Jahre alt und möchte Gitarre lernen.", ads: ["Musikschule Klang: Gitarre und Klavier für Kinder ab 6 Jahren.", "Gitarrenkurs für Erwachsene: jeden Montagabend, Kulturhaus."], a: 0, w: "\"ab 6 Jahren\" = 6 yaşından itibaren; 7 yaş uygun." }
      ]},
      { items: [
        { h: "Im Park", b: "Grillen verboten!\nBall spielen nur auf der Wiese am See.", q: "Man darf im Park nirgends Ball spielen.", a: 1, w: "Göl kenarındaki çimenlikte serbest; yasak olan mangal." },
        { h: "An der Bibliothek", b: "Öffnungszeiten: Di–Fr 10–18 Uhr, Sa 10–14 Uhr.\nMontag geschlossen.", q: "Am Samstag um 15 Uhr ist die Bibliothek geöffnet.", a: 1, w: "Cumartesi 14:00'te kapanıyor." },
        { h: "Im Restaurant", b: "Liebe Gäste, bitte warten Sie hier.\nWir bringen Sie zu Ihrem Tisch.", q: "Die Gäste sollen selbst einen Tisch suchen.", a: 1, w: "Beklemeleri isteniyor; masaya görevli götürüyor." },
        { h: "An der Haltestelle", b: "Die Haltestelle Goetheplatz ist bis 30. Juni geschlossen.\nBitte benutzen Sie die Haltestelle Marktstraße.", q: "Im Juni hält der Bus nicht am Goetheplatz.", a: 0, w: "30 Haziran'a kadar durak kapalı." },
        { h: "Am Schwarzen Brett", b: "Verkaufe Kinderbett, fast neu, 40 €.\nAnrufen bitte erst ab 17 Uhr: 0160 11 22 33.", q: "Man soll am Vormittag anrufen.", a: 1, w: "\"erst ab 17 Uhr\" = ancak 17'den sonra." }
      ]}
    ],
    schreiben: { form: "form_sport", tasks: ["w_a1_tourist"] }
  },

  {
    id: "a1_3", level: "A1", title: "Set 3", reserve: true,
    hoeren: [
      { items: [
        { s: [["f", "Guten Tag, zwei Kaffee und ein Stück Kuchen, bitte."], ["m", "Das macht zusammen 9 Euro 60."], ["f", "Hier sind zehn Euro. Stimmt so."]],
          q: "Was kostet alles zusammen?", o: ["6,90 Euro", "9,60 Euro", "10,60 Euro"], a: 1, w: "\"neun Euro sechzig\" = 9,60. 10 euro verip üstünü bırakıyor (\"Stimmt so\")." },
        { s: [["m", "Wo wohnst du jetzt, Mira? Noch bei deinen Eltern?"], ["f", "Nein. Zuerst wollte ich allein wohnen, aber das ist zu teuer. Jetzt wohne ich mit zwei Freundinnen zusammen."]],
          q: "Wie wohnt Mira?", o: ["Bei den Eltern", "Allein", "Mit Freundinnen"], a: 2, w: "\"Jetzt\" kelimesinden sonrası güncel durumu verir: iki arkadaşıyla." },
        { s: [["f", "Papa, wo ist meine Brille? Auf dem Tisch ist sie nicht."], ["m", "Schau mal in deiner Tasche."], ["f", "Nein … Ach, hier, sie liegt unter dem Sofa!"]],
          q: "Wo ist die Brille?", o: ["Auf dem Tisch", "In der Tasche", "Unter dem Sofa"], a: 2, w: "İki yer olumsuz; sonunda kanepenin altında bulunuyor." },
        { s: [["m", "Wie war dein Urlaub? Warst du wieder in den Bergen?"], ["f", "Nein, dieses Jahr waren wir am Meer. Nächstes Jahr machen wir eine Städtereise."]],
          q: "Wo war die Frau dieses Jahr?", o: ["⛰️ In den Bergen", "🏖️ Am Meer", "🏙️ In einer Stadt"], a: 1, w: "Dağ önceki yıllar, şehir gelecek yıl; \"dieses Jahr … am Meer\"." },
        { s: [["f", "Kann ich dir helfen? Suchst du etwas?"], ["m", "Ja, ich brauche einen Löffel für die Suppe. Messer und Gabel habe ich schon."]],
          q: "Was braucht der Mann?", o: ["🥄 Einen Löffel", "🔪 Ein Messer", "🍴 Eine Gabel"], a: 0, w: "Bıçak ve çatalı var; çorba için kaşık arıyor." },
        { s: [["m", "Wann hast du Geburtstag, Elena?"], ["f", "Am dritten Juni. Und du?"], ["m", "Ich auch im Juni, aber am dreizehnten!"]],
          q: "Wann hat Elena Geburtstag?", o: ["Am 3. Juni", "Am 13. Juni", "Am 30. Juni"], a: 0, w: "Elena \"am dritten\"; ayın on üçü erkeğin doğum günü." }
      ]},
      { items: [
        { s: [["f", "Liebe Besucherinnen und Besucher, das Museum ist heute bis 20 Uhr geöffnet. Um 18 Uhr gibt es eine Führung auf Englisch. Der Treffpunkt ist an der Kasse."]],
          q: "Das Museum schließt um 18 Uhr.", a: 1, w: "18:00 rehberli turun saati; müze 20:00'ye kadar açık." },
        { s: [["m", "Der Flug LH 230 nach Istanbul hat Verspätung. Die neue Abflugzeit ist 16 Uhr 40. Bitte warten Sie in der Halle."]],
          q: "Das Flugzeug nach Istanbul fliegt später.", a: 0, w: "Verspätung = rötar, yeni saat veriliyor." },
        { s: [["f", "Liebe Eltern, die Kinder der Klasse 2b kommen heute eine Stunde früher aus der Schule. Der Sportunterricht fällt aus."]],
          q: "Die Kinder haben heute Sport.", a: 1, w: "\"fällt aus\" = yapılmıyor (ausfallen)." },
        { s: [["m", "Nächster Halt: Hauptbahnhof. Dieser Zug endet hier. Bitte alle aussteigen."]],
          q: "Alle Fahrgäste müssen den Zug verlassen.", a: 0, w: "\"Bitte alle aussteigen\" = herkes insin." }
      ]},
      { items: [
        { s: [["f", "Hallo Kemal, hier ist Petra. Der Film beginnt um acht, aber ich möchte vorher noch etwas essen. Treffen wir uns schon um halb sieben?"]],
          q: "Wann möchte Petra Kemal treffen?", o: ["Um 18:30 Uhr", "Um 19:30 Uhr", "Um 20:00 Uhr"], a: 0, w: "Film 20:00'de; buluşma \"halb sieben\" = 18:30." },
        { s: [["m", "Guten Tag, Frau Kaya. Hier ist die Bibliothek. Sie haben noch zwei Bücher von uns. Bitte bringen Sie sie bis Freitag zurück."]],
          q: "Was soll Frau Kaya machen?", o: ["Bücher kaufen", "Bücher abholen", "Bücher zurückbringen"], a: 2, w: "zurückbringen = geri getirmek; abholen ise gidip almaktır." },
        { s: [["f", "Hi Jonas, ich bin's, Marie. Wir fahren am Sonntag nicht an den See, es ist zu kalt. Wir gehen ins Museum. Kommst du mit?"]],
          q: "Wohin geht Marie am Sonntag?", o: ["An den See", "Ins Museum", "Ins Schwimmbad"], a: 1, w: "Göl iptal; yerine müze." },
        { s: [["m", "Hallo Schatz, ich bin im Supermarkt. Eier gibt es nicht mehr. Ich habe Nudeln und Tomaten. Brauchen wir noch etwas? Schreib mir schnell!"]],
          q: "Was hat der Mann nicht bekommen?", o: ["Nudeln", "Tomaten", "Eier"], a: 2, w: "\"Eier gibt es nicht mehr\" = yumurta kalmamış." },
        { s: [["f", "Guten Tag, Herr Polat, hier ist die Firma Krause. Sie können bei uns anfangen! Ihr erster Arbeitstag ist der 1. April. Bitte kommen Sie um 8 Uhr ins Büro und bringen Sie Ihren Ausweis mit."]],
          q: "Was soll Herr Polat mitbringen?", o: ["Den Ausweis", "Den Vertrag", "Ein Foto"], a: 0, w: "\"bringen Sie Ihren Ausweis mit\" — Ausweis = kimlik." }
      ]}
    ],
    lesen: [
      { texts: [
          { h: "E-Mail von der Kursleiterin", b: "Liebe Teilnehmerinnen und Teilnehmer,\n\nam Freitag haben wir keinen Unterricht, wir machen einen Ausflug nach Potsdam. Wir treffen uns um 9 Uhr am Hauptbahnhof, Gleis 4. Die Fahrkarten kaufe ich. Bitte bringt etwas zu essen mit und zieht bequeme Schuhe an, denn wir gehen viel zu Fuß. Um 17 Uhr sind wir wieder zurück.\n\nViele Grüße\nMaren Vogt" },
          { h: "Nachricht von der Nachbarin", b: "Hallo Herr Öztürk,\n\nich habe heute ein Paket für Sie angenommen. Sie waren nicht zu Hause. Heute Abend bin ich im Theater, aber morgen ab 10 Uhr bin ich da. Sie können dann klingeln und es holen.\n\nIhre Nachbarin aus dem 3. Stock\nGisela Brandt" }
        ],
        items: [
          { ti: 0, q: "Die Gruppe fährt mit dem Zug.", a: 0, w: "Buluşma garda, \"Gleis 4\" ve \"Fahrkarten\" var: trenle gidiyorlar." },
          { ti: 0, q: "Die Teilnehmer müssen eine Fahrkarte kaufen.", a: 1, w: "\"Die Fahrkarten kaufe ich\" — biletleri öğretmen alıyor." },
          { ti: 0, q: "In Potsdam gibt es ein Mittagessen für alle.", a: 1, w: "Herkes yemeğini kendisi getiriyor: \"bringt etwas zu essen mit\"." },
          { ti: 1, q: "Frau Brandt hat ein Paket für Herrn Öztürk.", a: 0, w: "\"ein Paket für Sie angenommen\" = sizin adınıza teslim aldım." },
          { ti: 1, q: "Herr Öztürk kann das Paket heute Abend holen.", a: 1, w: "Bu akşam tiyatroda; yarın 10'dan itibaren evde." }
        ]},
      { items: [
        { q: "Sie möchten am Montagabend einen Film auf Deutsch sehen und nicht viel bezahlen.", ads: ["Kino Astoria: Montag ist Kinotag! Alle Filme 6 €. Beginn 18 und 20:30 Uhr.", "Theater am Markt: Montag Ruhetag. Karten ab 25 €."], a: 0, w: "Pazartesi indirimli sinema; tiyatro pazartesi kapalı (Ruhetag)." },
        { q: "Sie haben Zahnschmerzen. Es ist Sonntag.", ads: ["Zahnarzt Dr. Blum: Mo–Fr 8–17 Uhr, Termine nur nach Vereinbarung.", "Zahnärztlicher Notdienst: Samstag, Sonntag und Feiertag, 9–18 Uhr."], a: 1, w: "Notdienst = nöbetçi; pazar açık." },
        { q: "Sie möchten Ihre Eltern in der Türkei günstig anrufen.", ads: ["Tele-Shop: Ins Ausland telefonieren ab 1 Cent pro Minute!", "Handy-Klinik: Display kaputt? Wir reparieren alle Modelle."], a: 0, w: "Ausland = yurt dışı; dakikası 1 sentten." },
        { q: "Sie brauchen für eine Woche ein Auto.", ads: ["Autohaus Beck: Neuwagen und Gebrauchtwagen kaufen, faire Preise.", "Rent & Go: Autos mieten – Tag, Wochenende oder Woche."], a: 1, w: "Bir haftalığına → mieten (kiralamak), kaufen değil." },
        { q: "Sie wollen am Samstagvormittag frische Eier und Gemüse direkt vom Bauern kaufen.", ads: ["Wochenmarkt Lindenplatz: Mi und Sa 7–13 Uhr, Obst, Gemüse, Eier aus der Region.", "Bio-Restaurant Grün: Sa und So ab 17 Uhr, frische Küche."], a: 0, w: "Pazar yeri cumartesi sabahı açık ve yöresel ürün satıyor." }
      ]},
      { items: [
        { h: "Im Schwimmbad", b: "Kinder unter 8 Jahren nur mit Erwachsenen!", q: "Ein sechsjähriges Kind darf allein ins Schwimmbad.", a: 1, w: "8 yaş altı yalnızca yetişkinle girebilir." },
        { h: "An einem Geschäft", b: "Wir sind umgezogen!\nSie finden uns jetzt in der Bahnhofstraße 22.", q: "Das Geschäft hat eine neue Adresse.", a: 0, w: "umziehen = taşınmak." },
        { h: "Im Büro", b: "Mittagspause von 12 bis 13 Uhr.\nIn dieser Zeit ist das Telefon nicht besetzt.", q: "Um 12:30 Uhr kann man im Büro anrufen.", a: 1, w: "Öğle arasında telefona bakan yok." },
        { h: "Im Zug", b: "Ruhebereich\nBitte hier nicht telefonieren und leise sprechen.", q: "Man darf hier leise sprechen.", a: 0, w: "Telefon yasak, alçak sesle konuşmak serbest." },
        { h: "An der Kasse", b: "Hier nur Kartenzahlung.\nBar bezahlen: Kasse 1 und 2.", q: "An dieser Kasse kann man bar bezahlen.", a: 1, w: "Burada yalnızca kart; nakit için 1 ve 2 numaralı kasalar." }
      ]}
    ],
    schreiben: { form: "form_doctor", tasks: ["w_a1_visit"] }
  }
]);
