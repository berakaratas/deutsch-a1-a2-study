// Goethe A2 biçiminde özgün alıştırma setleri. Alanların anlamı için exam-a1.js dosyasına bak.
// Bölüme ait ortak alanlar: s (ortak ses), texts (ortak metin), pool (eşleştirme seçenekleri), yn (Ja/Nein soruları: a 0 = Ja, 1 = Nein)
window.EXAM_SETS = (window.EXAM_SETS || []).concat([
  {
    id: "a2_1", level: "A2", title: "Set 1",
    hoeren: [
      { items: [
        { s: [["m", "Und jetzt das Wetter für morgen. Im Norden bleibt es den ganzen Tag bewölkt, aber trocken. Im Süden scheint am Vormittag noch die Sonne, am Nachmittag gibt es dann starke Gewitter. Die Temperaturen liegen bei 24 Grad."]],
          q: "Wie wird das Wetter morgen Nachmittag im Süden?", o: ["Sonnig", "Bewölkt und trocken", "Es gibt Gewitter."], a: 2, w: "Güneş yalnızca öğleden önce; \"am Nachmittag … starke Gewitter\". \"Bewölkt\" kuzey için." },
        { s: [["f", "Hallo Herr Celik, hier spricht Frau Neumann von der Hausverwaltung. Der Techniker kommt nicht wie geplant am Dienstag, sondern erst am Donnerstag zwischen neun und elf Uhr. Bitte seien Sie zu Hause, damit er die Heizung reparieren kann."]],
          q: "Was soll Herr Celik machen?", o: ["Den Techniker anrufen", "Am Donnerstag zu Hause sein", "Die Heizung ausmachen"], a: 1, w: "Randevu perşembeye alındı ve evde olması isteniyor." },
        { s: [["f", "Achtung, eine Verkehrsmeldung: Auf der A3 zwischen Köln und Frankfurt gibt es nach einem Unfall zwölf Kilometer Stau. Bitte fahren Sie, wenn möglich, über die A45."]],
          q: "Was sollen die Autofahrer tun?", o: ["Eine andere Autobahn nehmen", "Langsamer fahren", "Mit der Bahn fahren"], a: 0, w: "A3'te kaza var; \"über die A45\" yani başka otoyol öneriliyor." },
        { s: [["m", "Hi Sibel, hier ist Daniel. Ich wollte dir sagen, dass ich die Konzertkarten bekommen habe. Sie waren aber teurer, als wir gedacht haben: 45 Euro pro Person. Du kannst mir das Geld am Samstag geben. Ich freue mich schon!"]],
          q: "Warum ruft Daniel an?", o: ["Er kann nicht ins Konzert gehen.", "Er hat Karten gekauft.", "Er möchte Geld leihen."], a: 1, w: "Biletleri aldığını haber veriyor; para borç değil, bilet parası." },
        { s: [["f", "Liebe Kundinnen und Kunden, besuchen Sie heute unsere Abteilung für Haushaltsgeräte im dritten Stock. Wenn Sie heute eine Kaffeemaschine kaufen, bekommen Sie zwei Tassen gratis dazu."]],
          q: "Was bekommt man heute kostenlos?", o: ["Einen Kaffee", "Eine Kaffeemaschine", "Zwei Tassen"], a: 2, w: "gratis = kostenlos. Makineyi alana iki fincan hediye." }
      ]},
      { s: [
          ["m", "Hallo Carla! Du hast ja diese Woche Urlaub. Was machst du denn so?"],
          ["f", "Hallo Felix! Ach, ich habe jeden Tag etwas vor. Am Montag war ich beim Friseur, wie du siehst."],
          ["m", "Sieht toll aus! Und heute, am Dienstag?"],
          ["f", "Heute wollte ich eigentlich schwimmen gehen, aber das Wetter ist so schlecht. Ich räume lieber meine Wohnung auf."],
          ["m", "Oje. Und morgen?"],
          ["f", "Am Mittwoch treffe ich meine Schwester. Wir wollten zuerst shoppen gehen, aber sie muss sparen. Jetzt machen wir zusammen eine Radtour."],
          ["m", "Schön. Am Donnerstag habe ich frei. Wollen wir ins Museum gehen?"],
          ["f", "Donnerstag geht leider nicht, da muss ich zum Zahnarzt. Schon um neun, und danach tut mir bestimmt alles weh."],
          ["m", "Du Arme! Dann vielleicht am Freitag?"],
          ["f", "Gern! Am Freitag gehen wir ins Museum. Und am Samstag backe ich einen Kuchen, meine Mutter hat Geburtstag."],
          ["m", "Und am Sonntag schläfst du bestimmt lange!"],
          ["f", "Genau, am Sonntag mache ich gar nichts!"]
        ],
        lead: "Was macht Carla an welchem Tag? (Örnek: Montag → Friseur)",
        pool: ["🏊 schwimmen", "🧹 aufräumen", "🛍️ einkaufen", "🚲 Rad fahren", "🦷 zum Zahnarzt gehen", "🖼️ ins Museum gehen", "🎂 backen", "🛌 nichts machen"],
        items: [
          { q: "Dienstag", a: 1, w: "Yüzmek istiyordu ama hava kötü: \"Ich räume lieber meine Wohnung auf.\"" },
          { q: "Mittwoch", a: 3, w: "Alışveriş planı değişti: \"Jetzt machen wir zusammen eine Radtour.\"" },
          { q: "Donnerstag", a: 4, w: "Müzeyi Felix öneriyor ama perşembe dişçi var." },
          { q: "Freitag", a: 5, w: "Müze cumaya kaldı." },
          { q: "Samstag", a: 6, w: "Annesinin doğum günü için kek pişiriyor (backen)." }
        ]},
      { items: [
        { s: [["f", "Und, wie war das neue Restaurant?"], ["m", "Das Essen war wirklich lecker und die Kellner waren sehr nett. Aber es war so laut! Wir konnten uns kaum unterhalten."]],
          q: "Was hat dem Mann nicht gefallen?", o: ["Das Essen", "Der Service", "Es war zu laut."], a: 2, w: "\"Aber\" sonrası eleştiri gelir: çok gürültülüymüş." },
        { s: [["m", "Welche Jacke soll ich nehmen? Die schwarze ist so elegant."], ["f", "Aber sie ist nicht warm genug für den Winter. Und die braune ist dir zu groß. Nimm doch die graue!"], ["m", "Du hast recht, die nehme ich."]],
          q: "Welche Jacke kauft der Mann?", o: ["Die schwarze", "Die braune", "Die graue"], a: 2, w: "Siyah yeterince sıcak değil, kahverengi büyük; griyi alıyor." },
        { s: [["f", "Wie bist du denn hergekommen? Mit der Bahn?"], ["m", "Nein, die Bahn hat heute gestreikt. Mein Kollege hat mich in seinem Auto mitgenommen."], ["f", "Das ist aber nett von ihm."]],
          q: "Wie ist der Mann gekommen?", o: ["Mit der Bahn", "Mit dem Auto", "Zu Fuß"], a: 1, w: "Tren grevde; iş arkadaşı arabasıyla getirmiş (mitnehmen)." },
        { s: [["m", "Entschuldigung, ich habe meine Tasche verloren."], ["f", "Wie sieht sie denn aus?"], ["m", "Sie ist klein und aus Leder. Mein Laptop war zum Glück nicht drin, auch kein Geld. Aber mein Pass!"]],
          q: "Was war in der Tasche?", o: ["Ein Laptop", "Geld", "Ein Pass"], a: 2, w: "Laptop ve para yokmuş; pasaportu içindeymiş." },
        { s: [["f", "Kommst du heute mit zum Sport?"], ["m", "Heute nicht. Ich muss noch für die Prüfung lernen."], ["f", "Die ist doch erst nächste Woche! Na gut, dann gehe ich allein."]],
          q: "Was macht der Mann heute?", o: ["Er lernt.", "Er macht Sport.", "Er schreibt eine Prüfung."], a: 0, w: "Sınav gelecek hafta; bugün yalnızca çalışıyor." }
      ]},
      { yn: true, s: [
          ["f", "Herzlich willkommen bei Radio Stadtwelle! Heute ist Murat Aksoy bei uns. Herr Aksoy, Sie haben vor zwei Jahren ein Café eröffnet. War das schon immer Ihr Traum?"],
          ["m", "Eigentlich nicht. Ich habe zuerst als Informatiker gearbeitet, fast zehn Jahre. Der Beruf war gut bezahlt, aber ich habe den ganzen Tag allein vor dem Computer gesessen. Das hat mir nicht gefallen."],
          ["f", "Und wie sind Sie auf die Idee mit dem Café gekommen?"],
          ["m", "Durch meine Großmutter. Sie hat früher immer für die ganze Familie gebacken. Ihre Rezepte benutze ich heute noch."],
          ["f", "Backen Sie alles selbst?"],
          ["m", "Am Anfang ja. Jetzt habe ich zwei Mitarbeiterinnen, die mir helfen. Allein schafft man das nicht."],
          ["f", "Wie sieht Ihr Arbeitstag aus?"],
          ["m", "Ich stehe um vier Uhr auf. Das ist hart! Dafür schließen wir schon um 17 Uhr und ich kann abends mit meinen Kindern spielen."],
          ["f", "Möchten Sie noch ein zweites Café aufmachen?"],
          ["m", "Viele fragen mich das. Aber nein, ein Café ist genug. Ich möchte Zeit für meine Familie haben."]
        ],
        items: [
          { q: "Herr Aksoy wollte schon als Kind ein Café haben.", a: 1, w: "\"Eigentlich nicht\" — önce bilgisayarcı olarak çalışmış." },
          { q: "In seinem alten Beruf war er viel allein.", a: 0, w: "\"den ganzen Tag allein vor dem Computer\"." },
          { q: "Die Rezepte kommen von seiner Großmutter.", a: 0, w: "\"Ihre Rezepte benutze ich heute noch.\"" },
          { q: "Herr Aksoy arbeitet ohne Hilfe.", a: 1, w: "Şimdi iki çalışanı var; tek başına başlangıçtaymış." },
          { q: "Er plant ein zweites Café.", a: 1, w: "\"Aber nein, ein Café ist genug.\"" }
        ]}
    ],
    lesen: [
      { texts: [{ h: "Zeitungsartikel: Ein Garten für alle", b: "Zwischen den hohen Häusern im Stadtteil Nordend gibt es seit drei Jahren einen besonderen Ort: den Nachbarschaftsgarten. Die Idee hatte Hanna Lindner (58). „Hier war früher ein alter Parkplatz, den niemand mehr gebraucht hat“, erzählt die Krankenschwester. „Ich habe die Stadt gefragt, ob wir dort Gemüse pflanzen dürfen.“\n\nAm Anfang waren sie nur zu fünft, heute machen mehr als sechzig Personen mit. Sie kommen aus vierzehn verschiedenen Ländern. Jede Familie hat ein kleines Beet. Einmal im Monat kochen alle zusammen mit dem Gemüse aus dem Garten.\n\nFür viele ist der Garten mehr als ein Hobby. „Als ich nach Deutschland kam, kannte ich niemanden“, sagt Omid (34). „Beim Arbeiten im Garten habe ich Deutsch gelernt und Freunde gefunden.“ Mitmachen kostet nichts, aber jeder muss zwei Stunden pro Woche helfen, zum Beispiel beim Gießen. Im Moment gibt es leider keinen freien Platz. Frau Lindner sucht deshalb schon ein zweites Grundstück." }],
        items: [
          { q: "Wo ist der Garten?", o: ["Auf einem früheren Parkplatz", "Neben einem Krankenhaus", "Auf dem Dach eines Hauses"], a: 0, w: "\"Hier war früher ein alter Parkplatz.\" Hastane tuzak: Hanna hemşire." },
          { q: "Wie viele Leute haben am Anfang mitgemacht?", o: ["Fünf", "Vierzehn", "Sechzig"], a: 0, w: "\"zu fünft\" = beş kişi. 14 ülke sayısı, 60 bugünkü sayı." },
          { q: "Was machen alle einmal im Monat?", o: ["Sie verkaufen Gemüse.", "Sie kochen gemeinsam.", "Sie lernen Deutsch."], a: 1, w: "zusammen = gemeinsam." },
          { q: "Für Omid ist der Garten wichtig, weil er dort …", o: ["Arbeit gefunden hat.", "Geld sparen kann.", "Leute kennengelernt hat."], a: 2, w: "\"Freunde gefunden\". \"Arbeiten im Garten\" ücretli iş değildir." },
          { q: "Wer im Garten mitmachen will, muss …", o: ["etwas bezahlen.", "jede Woche helfen.", "im Nordend wohnen."], a: 1, w: "Ücretsiz ama \"zwei Stunden pro Woche helfen\"." }
        ]},
      { texts: [{ h: "Kaufhaus Merkur – Wegweiser", b: "4. Stock: Restaurant, Kundentoiletten, Reisebüro, Friseur\n3. Stock: Möbel, Lampen, Bettwäsche, Handtücher, Teppiche\n2. Stock: Herrenkleidung, Sportkleidung, Sportgeräte, Koffer und Taschen\n1. Stock: Damenkleidung, Kinderkleidung, Schuhe, Spielwaren\nErdgeschoss: Parfüm, Schmuck, Uhren, Zeitschriften, Schreibwaren, Information\nUntergeschoss: Lebensmittel, Elektrogeräte, Computer, Schlüsseldienst" }],
        items: [
          { q: "Sie brauchen ein neues Handtuch für das Bad.", o: ["2. Stock", "3. Stock", "anderer Stock"], a: 1, w: "Handtücher 3. katta." },
          { q: "Sie suchen eine Puppe für Ihre Nichte.", o: ["1. Stock", "4. Stock", "anderer Stock"], a: 0, w: "Puppe (oyuncak bebek) → Spielwaren (oyuncak), 1. kat." },
          { q: "Sie möchten einen Kugelschreiber und ein Heft kaufen.", o: ["1. Stock", "Untergeschoss", "anderer Stock"], a: 2, w: "Schreibwaren (kırtasiye) zemin katta; seçeneklerde yok → anderer Stock." },
          { q: "Ihr Mann braucht eine Hose für das Büro.", o: ["1. Stock", "2. Stock", "anderer Stock"], a: 1, w: "Herrenkleidung 2. katta." },
          { q: "Sie möchten einen Flug buchen.", o: ["Erdgeschoss", "2. Stock", "anderer Stock"], a: 2, w: "Reisebüro 4. katta → anderer Stock." }
        ]},
      { texts: [{ h: "E-Mail von Katrin", b: "Liebe Derya,\n\nendlich habe ich Zeit, dir zu schreiben! Seit einem Monat wohne ich nun in Leipzig. Du weißt ja, dass ich wegen meiner neuen Stelle umgezogen bin. Die Arbeit im Kindergarten macht mir großen Spaß, aber abends bin ich immer todmüde.\n\nMeine Wohnung ist kleiner als die alte, dafür habe ich jetzt einen Balkon. Leider höre ich nachts die Straßenbahn. Daran muss ich mich noch gewöhnen.\n\nAm Wochenende bin ich oft allein, denn ich kenne hier noch nicht viele Leute. Deshalb habe ich mich bei einem Chor angemeldet. Die erste Probe ist nächsten Dienstag. Ich bin schon ein bisschen nervös, weil ich lange nicht mehr gesungen habe.\n\nWillst du mich nicht im Mai besuchen? Du kannst auf meinem Sofa schlafen. Bring aber bitte einen Schlafsack mit, ich habe nur eine Decke.\n\nLiebe Grüße\nKatrin" }],
        items: [
          { q: "Katrin ist umgezogen, weil …", o: ["ihre alte Wohnung zu klein war.", "sie dort Arbeit gefunden hat.", "sie bei Freunden wohnen wollte."], a: 1, w: "\"wegen meiner neuen Stelle\" — Stelle = iş." },
          { q: "Was stört Katrin an der Wohnung?", o: ["Es ist nachts laut.", "Sie hat keinen Balkon.", "Sie ist zu teuer."], a: 0, w: "Geceleri tramvay sesi duyuyor; balkonu var." },
          { q: "Warum geht Katrin in einen Chor?", o: ["Sie möchte Leute kennenlernen.", "Sie singt schon seit Jahren jede Woche.", "Ihre Kollegen singen dort."], a: 0, w: "\"ich kenne hier noch nicht viele Leute. Deshalb …\"" },
          { q: "Wie fühlt sich Katrin vor der ersten Probe?", o: ["Müde", "Aufgeregt", "Traurig"], a: 1, w: "nervös ≈ aufgeregt. Yorgunluk iş sonrası için söyleniyor." },
          { q: "Was soll Derya mitbringen?", o: ["Eine Decke", "Ein Sofa", "Einen Schlafsack"], a: 2, w: "\"Bring aber bitte einen Schlafsack mit.\"" }
        ]},
      { lead: "Welche Anzeige passt? Für eine Person gibt es keine passende Anzeige → X.",
        texts: [
          { h: "a", b: "www.kochen-mit-freude.example\nKochkurse für Anfänger: italienisch, indisch, vegetarisch. Samstags 11–15 Uhr. Alle Zutaten im Preis inklusive." },
          { h: "b", b: "www.umzug-express.example\nWir packen, tragen und fahren! Umzüge in ganz Deutschland. Auch kurzfristig und am Wochenende." },
          { h: "c", b: "www.sprachtandem.example\nLerne Deutsch und hilf anderen mit deiner Sprache. Kostenlos anmelden und Partner in deiner Stadt finden." },
          { h: "d", b: "www.tierhotel-pfote.example\nSie fahren in den Urlaub? Wir kümmern uns um Ihren Hund oder Ihre Katze. Ab 15 € pro Tag." },
          { h: "e", b: "www.second-hand-kids.example\nGebrauchte Kleidung und Spielzeug für Kinder von 0 bis 12. Kaufen und verkaufen, ganz einfach online." },
          { h: "f", b: "www.wandern-mit-kindern.example\nLeichte Touren für Familien, mit Karten, Fotos und Tipps für Spielplätze unterwegs." }
        ],
        pool: ["a", "b", "c", "d", "e", "f", "X"],
        items: [
          { q: "Elif fliegt zwei Wochen in die Türkei und sucht jemanden für ihre Katze.", a: 3, w: "Tierhotel evcil hayvana bakıyor." },
          { q: "Robert möchte Deutsch üben, hat aber kein Geld für einen Kurs.", a: 2, w: "\"Kostenlos\" dil partneri (Tandem)." },
          { q: "Familie Schulz möchte am Sonntag mit den kleinen Kindern in der Natur sein.", a: 5, w: "Aileler için kolay yürüyüş rotaları." },
          { q: "Nadja sucht einen Backkurs für ihre achtjährige Tochter.", a: 6, w: "a, yeni başlayanlara yemek kursu; pastacılık (backen) ve çocuk için değil → X." },
          { q: "Amir hat eine neue Wohnung in Bremen und braucht Hilfe mit seinen Möbeln.", a: 1, w: "Taşınma şirketi (Umzug)." }
        ]}
    ],
    schreiben: { tasks: ["w_a2_moving_sms", "w_a2_teacher"] }
  },

  {
    id: "a2_2", level: "A2", title: "Set 2",
    hoeren: [
      { items: [
        { s: [["f", "Guten Tag, Frau Arslan, hier ist die Buchhandlung Seidel. Das Buch, das Sie bestellt haben, ist leider nicht mehr lieferbar. Es gibt aber eine neue Ausgabe, die kostet drei Euro mehr. Möchten Sie die haben? Bitte sagen Sie uns Bescheid."]],
          q: "Warum ruft die Buchhandlung an?", o: ["Das Buch ist angekommen.", "Das bestellte Buch gibt es nicht mehr.", "Frau Arslan hat nicht bezahlt."], a: 1, w: "\"nicht mehr lieferbar\" = artık temin edilemiyor." },
        { s: [["m", "Radio Eins, Veranstaltungstipps. Am Samstag findet im Stadtpark das große Sommerfest statt. Der Eintritt ist frei. Bei Regen feiern wir in der Stadthalle. Los geht es um 15 Uhr."]],
          q: "Was passiert bei schlechtem Wetter?", o: ["Das Fest fällt aus.", "Das Fest ist in der Stadthalle.", "Das Fest beginnt später."], a: 1, w: "Yağmurda iptal değil, salona alınıyor." },
        { s: [["f", "Lieber Fahrgast, der Intercity nach Stuttgart hat heute leider kein Bordrestaurant. In Wagen 7 bekommen Sie aber kalte Getränke und Brötchen."]],
          q: "Was gibt es im Zug?", o: ["Warmes Essen", "Belegte Brötchen und Getränke", "Nichts zu essen"], a: 1, w: "Restoran yok ama 7. vagonda soğuk içecek ve sandviç var." },
        { s: [["m", "Hallo Ina, hier ist Paul. Ich stehe vor deinem Haus, aber niemand macht auf. Hast du unseren Termin vergessen? Ich warte noch zehn Minuten im Café an der Ecke. Ruf mich an!"]],
          q: "Wo wartet Paul jetzt?", o: ["Vor dem Haus", "Im Café", "Im Auto"], a: 1, w: "Evin önünde duruyor ama bekleyeceği yer köşedeki kafe." },
        { s: [["f", "Und hier noch ein Tipp für Ihre Gesundheit: Trinken Sie im Sommer genug Wasser, mindestens zwei Liter am Tag. Kaffee und Cola sind keine gute Lösung. Und gehen Sie zwischen 12 und 15 Uhr nicht in die Sonne."]],
          q: "Was soll man im Sommer tun?", o: ["Viel Wasser trinken", "Mittags in die Sonne gehen", "Mehr Kaffee trinken"], a: 0, w: "\"mindestens zwei Liter\" su. Diğer ikisi yapılmaması gerekenler." }
      ]},
      { s: [
          ["f", "Du, Tom, nächste Woche ist doch das Abschiedsfest für Frau Keller. Wer bringt eigentlich was mit?"],
          ["m", "Warte, ich habe eine Liste gemacht. Ich selbst kümmere mich um die Musik."],
          ["f", "Gut. Und was macht Sandra? Bringt sie wieder ihren Nudelsalat mit?"],
          ["m", "Nein, Sandra hat diesmal wenig Zeit zum Kochen. Sie kauft die Getränke."],
          ["f", "Und Herr Yilmaz?"],
          ["m", "Der backt so gern. Zuerst wollte er Brot backen, aber dann hat er gesagt, er macht einen Schokoladenkuchen."],
          ["f", "Lecker! Den Salat kann Olga machen, oder?"],
          ["m", "Olga? Nein, die kann so toll fotografieren. Sie bringt ihre Kamera mit. Den Nudelsalat macht Ben."],
          ["f", "Ben kocht? Na, da bin ich gespannt. Und wer besorgt das Geschenk?"],
          ["m", "Das wolltest du doch machen, Lena!"],
          ["f", "Ach, stimmt. Ich dachte an Blumen, aber Blumen sind langweilig. Ich kaufe einen Reiseführer, sie will doch nach Portugal."],
          ["m", "Perfekt!"]
        ],
        lead: "Wer bringt was mit? (Örnek: Tom → Musik)",
        pool: ["🥤 Getränke", "🥗 Nudelsalat", "🍞 Brot", "🍫 Schokoladenkuchen", "📷 Kamera", "💐 Blumen", "📖 Buch", "🍽️ Teller"],
        items: [
          { q: "Sandra", a: 0, w: "Bu kez salata değil: \"Sie kauft die Getränke.\"" },
          { q: "Herr Yilmaz", a: 3, w: "Önce ekmek dedi, sonra çikolatalı kekte karar kıldı." },
          { q: "Olga", a: 4, w: "Fotoğraf çektiği için kamerasını getiriyor." },
          { q: "Ben", a: 1, w: "\"Den Nudelsalat macht Ben.\"" },
          { q: "Lena", a: 6, w: "Çiçek sıkıcı; gezi rehberi (Reiseführer) = kitap." }
        ]},
      { items: [
        { s: [["m", "Haben Sie schon gewählt?"], ["f", "Ja, ich hätte gern den Fisch, aber ohne Reis. Kann ich stattdessen Kartoffeln haben?"], ["m", "Selbstverständlich."]],
          q: "Was isst die Frau?", o: ["Fisch mit Reis", "Fisch mit Kartoffeln", "Kartoffeln mit Salat"], a: 1, w: "stattdessen = onun yerine: pilav yerine patates." },
        { s: [["f", "Warum bist du so müde? Hast du wieder so lange ferngesehen?"], ["m", "Nein. Das Baby der Nachbarn hat die ganze Nacht geweint. Ich habe kein Auge zugemacht."]],
          q: "Warum ist der Mann müde?", o: ["Er hat lange ferngesehen.", "Er hat viel gearbeitet.", "Es war nachts zu laut."], a: 2, w: "Komşunun bebeği ağlamış; \"kein Auge zumachen\" = hiç uyumamak." },
        { s: [["m", "Entschuldigung, fährt dieser Bus zum Krankenhaus?"], ["f", "Nein, der fährt zum Bahnhof. Sie brauchen die Linie 18, die hält da drüben, vor der Bäckerei."]],
          q: "Wo muss der Mann einsteigen?", o: ["Am Bahnhof", "Am Krankenhaus", "Vor der Bäckerei"], a: 2, w: "18 numara karşıda, fırının önünde duruyor." },
        { s: [["f", "Hast du die Wohnung genommen?"], ["m", "Nein. Sie war hell und die Miete war auch in Ordnung. Aber mein Hund darf nicht mit einziehen."], ["f", "Schade!"]],
          q: "Warum nimmt der Mann die Wohnung nicht?", o: ["Haustiere sind verboten.", "Sie ist zu dunkel.", "Sie ist zu teuer."], a: 0, w: "Aydınlık ve kirası uygun; köpeğe izin yok." },
        { s: [["m", "Wie hat dir der Film gefallen?"], ["f", "Die Schauspieler waren super. Aber die Geschichte habe ich nicht verstanden. Und du?"], ["m", "Mir ging es genauso."]],
          q: "Was sagen beide über den Film?", o: ["Die Schauspieler waren schlecht.", "Die Geschichte war schwer zu verstehen.", "Der Film war zu lang."], a: 1, w: "\"Mir ging es genauso\" = ben de aynıyım: ikisi de konuyu anlamamış." }
      ]},
      { yn: true, s: [
          ["m", "Guten Abend, liebe Hörerinnen und Hörer. Bei uns ist heute Jasmin Weber. Frau Weber, Sie sind ein Jahr lang mit dem Fahrrad durch Europa gefahren. Ganz allein?"],
          ["f", "Die ersten zwei Monate war mein Bruder dabei. Danach musste er wieder arbeiten und ich bin allein weitergefahren."],
          ["m", "Hatten Sie keine Angst?"],
          ["f", "Meine Eltern hatten Angst! Ich nicht. Die Menschen waren überall sehr freundlich. Oft haben sie mich sogar zum Essen eingeladen."],
          ["m", "Wo haben Sie geschlafen?"],
          ["f", "Meistens im Zelt. Hotels waren mir zu teuer. Nur im Winter, in Spanien, habe ich für sechs Wochen ein Zimmer gemietet."],
          ["m", "Was war das Schwierigste?"],
          ["f", "Der Regen in Irland. Drei Wochen lang war alles nass, meine Kleidung, meine Schuhe. Da wollte ich nach Hause fahren."],
          ["m", "Aber Sie sind weitergefahren. Und was machen Sie jetzt?"],
          ["f", "Ich schreibe ein Buch über meine Reise. Es soll im Herbst fertig sein."],
          ["m", "Da freuen wir uns drauf. Vielen Dank, Frau Weber!"]
        ],
        items: [
          { q: "Jasmin Weber ist das ganze Jahr allein gefahren.", a: 1, w: "İlk iki ay kardeşi de yanındaymış." },
          { q: "Ihre Eltern haben sich Sorgen gemacht.", a: 0, w: "\"Meine Eltern hatten Angst\" ≈ sich Sorgen machen." },
          { q: "Sie hat meistens in Hotels übernachtet.", a: 1, w: "\"Meistens im Zelt\" — çoğunlukla çadırda." },
          { q: "In Irland hatte sie Probleme mit dem Wetter.", a: 0, w: "Üç hafta yağmur yağmış, her şey ıslanmış." },
          { q: "Ihr Buch kann man schon kaufen.", a: 1, w: "Hâlâ yazıyor; sonbaharda bitecek." }
        ]}
    ],
    lesen: [
      { texts: [{ h: "Zeitungsartikel: Reparieren statt wegwerfen", b: "Die Kaffeemaschine macht keinen Kaffee mehr, das Radio bleibt still. Viele Leute werfen solche Dinge weg und kaufen neue. Im „Reparaturcafé“ in Freiburg ist das anders. Jeden ersten Samstag im Monat helfen dort Freiwillige, kaputte Geräte zu reparieren.\n\n„Die Leute sollen nicht nur ihr Gerät abgeben und warten“, sagt Georg Haller (67), der früher Elektriker war. „Sie sitzen neben uns und machen mit. So lernen sie etwas.“ Für die Hilfe bezahlt man nichts, aber wer möchte, kann etwas Geld in eine Box legen. Damit kauft das Team neues Werkzeug.\n\nDie meisten Besucher bringen Lampen und Küchengeräte mit. Auch Kleidung kann man reparieren lassen: Zwei Schneiderinnen kommen regelmäßig. Nur Handys nimmt das Team nicht an, weil die Ersatzteile zu teuer sind.\n\nSeit der Eröffnung vor vier Jahren haben die Freiwilligen über 2.000 Dinge gerettet. „Nicht alles klappt“, lacht Haller. „Aber Kaffee und Kuchen gibt es immer!“" }],
        items: [
          { q: "Wann ist das Reparaturcafé geöffnet?", o: ["Jeden Samstag", "Einmal im Monat", "Einmal im Jahr"], a: 1, w: "\"Jeden ersten Samstag im Monat\" = ayda bir kez." },
          { q: "Was sollen die Besucher tun?", o: ["Beim Reparieren helfen", "Ihr Gerät dort lassen", "Neue Geräte kaufen"], a: 0, w: "\"Sie sitzen neben uns und machen mit.\"" },
          { q: "Wie viel kostet die Reparatur?", o: ["Jeder zahlt einen festen Preis.", "Man bezahlt nur das Werkzeug.", "Man gibt so viel, wie man möchte."], a: 2, w: "Ücretsiz; isteyen kutuya para bırakıyor." },
          { q: "Was kann man dort nicht reparieren lassen?", o: ["Lampen", "Kleidung", "Handys"], a: 2, w: "\"Nur Handys nimmt das Team nicht an.\"" },
          { q: "Georg Haller …", o: ["hat früher als Elektriker gearbeitet.", "verkauft Kaffeemaschinen.", "ist Schneider."], a: 0, w: "\"der früher Elektriker war\"." }
        ]},
      { texts: [{ h: "Volkshochschule – Programm am Tag der offenen Tür", b: "Raum 101: 10–12 Uhr Einstufungstest Deutsch, Beratung zu allen Sprachkursen\nRaum 102: 11 Uhr Schnupperkurs Spanisch · 13 Uhr Schnupperkurs Japanisch\nRaum 203: 10–14 Uhr Computer: Fotos am PC bearbeiten, Hilfe mit dem Smartphone\nRaum 204: 12 Uhr Vortrag „Gesund essen im Beruf“ · 14 Uhr Yoga im Büro\nRaum 305: 10–15 Uhr Malen und Basteln für Kinder ab 5 Jahren\nHalle: 11 Uhr Tanzgruppe „Salsa“ · 15 Uhr Konzert des Chors\nInformation (Eingang): Anmeldung, Preise, Kursprogramm, Fundbüro" }],
        items: [
          { q: "Sie möchten wissen, welcher Deutschkurs für Sie richtig ist.", o: ["Raum 101", "Raum 102", "anderer Raum"], a: 0, w: "Einstufungstest = seviye tespit sınavı, 101." },
          { q: "Ihr sechsjähriger Sohn malt gern.", o: ["Raum 204", "Raum 305", "anderer Raum"], a: 1, w: "5 yaş üstüne resim ve el işi: 305." },
          { q: "Sie haben Ihren Schirm im Haus verloren.", o: ["Raum 203", "Halle", "anderer Raum"], a: 2, w: "Fundbüro (kayıp eşya) girişteki danışmada → anderer Raum." },
          { q: "Sie verstehen Ihr neues Handy nicht.", o: ["Raum 101", "Raum 203", "anderer Raum"], a: 1, w: "\"Hilfe mit dem Smartphone\" 203'te." },
          { q: "Sie hören gern Musik und haben erst am Nachmittag ab drei Uhr Zeit.", o: ["Halle", "Raum 204", "anderer Raum"], a: 0, w: "15:00'te Halle'de koro konseri." }
        ]},
      { texts: [{ h: "E-Mail von Stefan", b: "Lieber Onur,\n\nvielen Dank für deine Nachricht und die Fotos von eurem Baby! Es ist wirklich süß.\n\nBei mir gibt es auch Neuigkeiten: Ich habe im Februar meine Prüfung als Busfahrer bestanden! Die Theorie war leicht, aber bei der Fahrprüfung hatte ich große Angst. Seit März fahre ich nun jeden Tag durch Nürnberg. Am schönsten finde ich die Frühschicht, weil die Straßen dann noch leer sind. Nur das frühe Aufstehen ist nichts für mich.\n\nLeider kann ich im Juli nicht zu eurem Sommerfest kommen. Neue Kollegen bekommen in den Ferien keinen Urlaub. Aber im Oktober habe ich zwei Wochen frei. Passt es euch dann?\n\nKannst du mir noch die Adresse von dem Hotel schicken, in dem ihr in Izmir wart? Meine Eltern suchen etwas Ruhiges am Meer.\n\nViele Grüße, auch an deine Frau\nStefan" }],
        items: [
          { q: "Was hat Onur geschickt?", o: ["Bilder von seinem Kind", "Bilder vom Urlaub", "Eine Einladung zur Hochzeit"], a: 0, w: "\"die Fotos von eurem Baby\"." },
          { q: "Was war für Stefan schwer?", o: ["Die Theorieprüfung", "Die Fahrprüfung", "Die Arbeit am Abend"], a: 1, w: "Teori kolaydı; sürüş sınavında çok korkmuş." },
          { q: "Was gefällt Stefan an der Frühschicht?", o: ["Er kann länger schlafen.", "Es gibt wenig Verkehr.", "Er verdient mehr."], a: 1, w: "\"die Straßen … noch leer\" = az trafik. Erken kalkmayı sevmiyor." },
          { q: "Stefan kommt nicht zum Sommerfest, weil er …", o: ["keinen Urlaub bekommt.", "schon nach Izmir fährt.", "krank ist."], a: 0, w: "Yeni çalışanlar tatil döneminde izin alamıyor." },
          { q: "Für wen braucht Stefan die Hoteladresse?", o: ["Für sich selbst", "Für seine Kollegen", "Für seine Eltern"], a: 2, w: "\"Meine Eltern suchen etwas Ruhiges am Meer.\"" }
        ]},
      { lead: "Welche Anzeige passt? Für eine Person gibt es keine passende Anzeige → X.",
        texts: [
          { h: "a", b: "www.mitfahren-spart.example\nFreie Plätze im Auto anbieten oder finden. Günstig durch ganz Europa reisen." },
          { h: "b", b: "www.nachhilfe-top.example\nBessere Noten in Mathe und Englisch! Lehrer kommen nach Hause. Für Schüler von Klasse 5 bis 10." },
          { h: "c", b: "www.zimmer-frei.example\nWohngemeinschaften in deiner Stadt: Zimmer suchen und anbieten. Besonders für Studenten." },
          { h: "d", b: "www.hochzeitsfoto-klick.example\nWir fotografieren Ihren schönsten Tag. Hochzeiten und Familienfeste, auch sonntags." },
          { h: "e", b: "www.gartenhilfe24.example\nRasen mähen, Bäume schneiden, Blumen pflanzen – wir machen Ihren Garten schön!" },
          { h: "f", b: "www.fit-ab-60.example\nGymnastik, Schwimmen und Tanzen für Senioren. Erste Stunde gratis." }
        ],
        pool: ["a", "b", "c", "d", "e", "f", "X"],
        items: [
          { q: "Leyla beginnt im Herbst ihr Studium in Mainz und sucht ein günstiges Zimmer.", a: 2, w: "WG odaları, özellikle öğrencilere." },
          { q: "Herr Brandt ist 72 und möchte sich mehr bewegen.", a: 5, w: "60 yaş üstüne spor; sich bewegen = hareket etmek." },
          { q: "Tim möchte billig nach Prag fahren, hat aber kein Auto.", a: 0, w: "Araç paylaşımı (mitfahren)." },
          { q: "Carmen möchte lernen, wie man bessere Fotos macht.", a: 6, w: "d fotoğraf çekme hizmeti veriyor, kurs değil → X." },
          { q: "Der Sohn von Frau Polat ist in der 7. Klasse und hat Probleme in Mathematik.", a: 1, w: "5–10. sınıflara matematik özel dersi." }
        ]}
    ],
    schreiben: { tasks: ["w_a2_cinema_sms", "w_a2_boss"] }
  },

  {
    id: "a2_3", level: "A2", title: "Set 3", reserve: true,
    hoeren: [
      { items: [
        { s: [["m", "Guten Tag, Frau Sahin, hier ist Fahrrad Müller. Ihr Rad ist repariert. Die Bremsen waren kaputt, das Licht funktioniert auch wieder. Es kostet 62 Euro. Wir haben heute bis 19 Uhr offen, am Samstag nur bis 13 Uhr."]],
          q: "Bis wann kann Frau Sahin das Rad am Samstag abholen?", o: ["Bis 13 Uhr", "Bis 16 Uhr", "Bis 19 Uhr"], a: 0, w: "19:00 bugün için; cumartesi yalnızca 13:00'e kadar." },
        { s: [["f", "Es ist acht Uhr, die Nachrichten. In Hannover haben heute Nacht Feuerwehrleute einen Mann aus dem Fluss gerettet. Er wollte seinen Hund aus dem Wasser holen. Beiden geht es gut."]],
          q: "Was ist passiert?", o: ["Ein Haus hat gebrannt.", "Ein Hund hat einen Mann gerettet.", "Ein Mann war im Wasser und brauchte Hilfe."], a: 2, w: "İtfaiye geçiyor ama yangın yok: nehirden adam kurtarılmış." },
        { s: [["m", "Liebe Gäste, unser Schwimmbad schließt heute schon um 18 Uhr, weil wir das Wasser wechseln. Die Sauna bleibt wie immer bis 22 Uhr geöffnet."]],
          q: "Was können die Gäste um 20 Uhr machen?", o: ["Schwimmen", "In die Sauna gehen", "Beides"], a: 1, w: "Havuz 18:00'de kapanıyor; sauna 22:00'ye kadar açık." },
        { s: [["f", "Hallo Deniz, hier ist Britta. Du, ich habe am Wochenende doch keinen Babysitter gefunden. Könntest du vielleicht am Samstagabend zwei Stunden auf Emma aufpassen? Ich bringe Pizza mit! Melde dich, ja?"]],
          q: "Was möchte Britta?", o: ["Deniz soll auf das Kind aufpassen.", "Deniz soll Pizza kaufen.", "Deniz soll mit ihr ausgehen."], a: 0, w: "auf jemanden aufpassen = birine göz kulak olmak. Pizzayı Britta getiriyor." },
        { s: [["m", "Achtung am Gleis 3! Der Regionalexpress nach Kassel fällt heute aus. Der nächste Zug nach Kassel fährt in 40 Minuten von Gleis 6. Ihre Fahrkarten sind auch in diesem Zug gültig."]],
          q: "Was müssen die Reisenden nach Kassel tun?", o: ["Neue Fahrkarten kaufen", "Mit dem Bus fahren", "Auf den nächsten Zug warten"], a: 2, w: "Tren iptal; 40 dakika sonra yenisi var ve biletler geçerli." }
      ]},
      { s: [
          ["f", "Hallo Marek, du suchst doch noch Geschenke für deine Familie, oder?"],
          ["m", "Ja, bald ist Weihnachten. Für meine Mutter habe ich schon einen Schal."],
          ["f", "Schön! Und für deinen Vater? Wieder ein Buch?"],
          ["m", "Er hat schon so viele Bücher. Er kocht doch jetzt so gern, deshalb bekommt er ein gutes Messer."],
          ["f", "Gute Idee. Deine Schwester mag doch Schmuck, oder?"],
          ["m", "Ja, aber eine Kette ist mir zu teuer. Sie reist viel, also schenke ich ihr einen Rucksack."],
          ["f", "Und dein kleiner Bruder? Bestimmt etwas für den Computer."],
          ["m", "Meine Eltern finden, dass er zu viel spielt. Ich kaufe ihm einen Fußball, dann geht er mal raus!"],
          ["f", "Haha! Und deine Oma?"],
          ["m", "Die Oma sagt immer, sie braucht nichts. Ich backe ihr Kekse, die liebt sie."],
          ["f", "Wie süß. Und deine Freundin?"],
          ["m", "Für sie habe ich etwas Besonderes: Ich habe unsere schönsten Fotos drucken lassen und daraus ein Album gemacht."]
        ],
        lead: "Was schenkt Marek wem? (Örnek: Mutter → Schal)",
        pool: ["📚 ein Buch", "🔪 ein Messer", "📿 eine Kette", "🎒 einen Rucksack", "⚽ einen Ball", "🎮 ein Computerspiel", "🍪 Kekse", "📷 ein Fotoalbum"],
        items: [
          { q: "Vater", a: 1, w: "Kitabı çok; yemek yapmayı sevdiği için bıçak." },
          { q: "Schwester", a: 3, w: "Kolye pahalı; çok gezdiği için sırt çantası." },
          { q: "Bruder", a: 4, w: "Bilgisayar oyunu değil, dışarı çıksın diye futbol topu." },
          { q: "Oma", a: 6, w: "\"Ich backe ihr Kekse.\"" },
          { q: "Freundin", a: 7, w: "Fotoğraflardan albüm yapmış." }
        ]},
      { items: [
        { s: [["f", "Wie lange lernst du schon Klavier?"], ["m", "Ich habe mit sechs angefangen, aber mit zwölf aufgehört. Seit einem Jahr nehme ich wieder Unterricht."]],
          q: "Seit wann hat der Mann wieder Unterricht?", o: ["Seit einem Jahr", "Seit sechs Jahren", "Seit zwölf Jahren"], a: 0, w: "6 ve 12 yaş bilgisi; \"Seit einem Jahr … wieder\"." },
        { s: [["m", "Hier ist es aber kalt! Ist das Fenster offen?"], ["f", "Nein, die Heizung geht nicht. Ich habe schon den Hausmeister angerufen. Möchtest du einen Tee?"], ["m", "Gern!"]],
          q: "Warum ist es kalt?", o: ["Das Fenster ist offen.", "Die Heizung ist kaputt.", "Die Tür schließt nicht."], a: 1, w: "\"die Heizung geht nicht\" = çalışmıyor." },
        { s: [["f", "Was hast du im Urlaub am liebsten gemacht?"], ["m", "Die Strände waren leider voll und die Museen geschlossen. Aber die langen Abende mit den Einheimischen, das war das Beste!"]],
          q: "Was hat dem Mann am besten gefallen?", o: ["Der Strand", "Die Museen", "Die Abende mit den Leuten"], a: 2, w: "Einheimische = yerli halk. \"das war das Beste\"." },
        { s: [["m", "Ich möchte dieses Hemd zurückgeben."], ["f", "Haben Sie den Kassenbon?"], ["m", "Leider nicht."], ["f", "Dann kann ich Ihnen das Geld nicht geben. Aber Sie können sich ein anderes Hemd aussuchen."]],
          q: "Was kann der Mann machen?", o: ["Das Geld zurückbekommen", "Das Hemd umtauschen", "Den Kassenbon kaufen"], a: 1, w: "Fiş yok, para iadesi yok; ama başka gömlekle değiştirebilir (umtauschen)." },
        { s: [["f", "Gehst du heute zu Fuß nach Hause?"], ["m", "Eigentlich wollte ich das, aber mein Knie tut weh. Ich nehme lieber ein Taxi."], ["f", "Warte, ich kann dich fahren!"], ["m", "Oh, das ist nett, danke!"]],
          q: "Wie kommt der Mann nach Hause?", o: ["Zu Fuß", "Mit dem Taxi", "Die Frau fährt ihn."], a: 2, w: "Taksi planı kadının teklifiyle değişti. Diyaloğu sonuna kadar dinle!" }
      ]},
      { yn: true, s: [
          ["f", "Guten Morgen! Unser Gast heute ist Lukas Brandt. Er ist 26 und arbeitet als Hebamme – als einer von sehr wenigen Männern in Deutschland. Lukas, wie reagieren die Leute darauf?"],
          ["m", "Am Anfang sind viele überrascht. Aber nach fünf Minuten ist es meistens kein Thema mehr."],
          ["f", "Wie bist du zu diesem Beruf gekommen?"],
          ["m", "Ich habe nach der Schule ein Praktikum im Krankenhaus gemacht. Eigentlich wollte ich Arzt werden. Aber dann habe ich eine Geburt gesehen, und das war so schön, dass ich meine Pläne geändert habe."],
          ["f", "Was sagt deine Familie?"],
          ["m", "Meine Mutter war sofort begeistert. Mein Vater hat zuerst gelacht. Heute ist er sehr stolz."],
          ["f", "Was ist schwierig an der Arbeit?"],
          ["m", "Die Arbeitszeiten. Babys kommen auch nachts und an Weihnachten! Meine Freunde sehe ich deshalb zu selten."],
          ["f", "Möchtest du immer im Krankenhaus arbeiten?"],
          ["m", "Nein. In zwei, drei Jahren möchte ich mit einer Kollegin eine eigene Praxis eröffnen."],
          ["f", "Viel Erfolg dabei!"]
        ],
        items: [
          { q: "Viele Leute wundern sich zuerst über Lukas' Beruf.", a: 0, w: "\"viele überrascht\" ≈ sich wundern." },
          { q: "Lukas wollte schon immer Hebamme werden.", a: 1, w: "\"Eigentlich wollte ich Arzt werden.\"" },
          { q: "Der Vater war sofort froh über die Entscheidung.", a: 1, w: "Hemen sevinen annesi; babası önce gülmüş." },
          { q: "Lukas hat wenig Zeit für seine Freunde.", a: 0, w: "\"Meine Freunde sehe ich … zu selten.\"" },
          { q: "Er möchte später nicht mehr im Krankenhaus arbeiten.", a: 0, w: "2–3 yıl içinde kendi muayenehanesini açmak istiyor." }
        ]}
    ],
    lesen: [
      { texts: [{ h: "Zeitungsartikel: Die Bibliothek auf vier Rädern", b: "In den Dörfern rund um Husum gibt es keine Buchläden und keine Bibliothek. Aber es gibt Birte Jansen (45) und ihren gelben Bus. Seit elf Jahren fährt sie von Dorf zu Dorf und bringt den Menschen Bücher, Filme und Spiele.\n\n„Ich habe rund 4.000 Medien dabei“, sagt sie. „Wenn jemand etwas Bestimmtes möchte, bringe ich es beim nächsten Mal mit.“ In jedes Dorf kommt der Bus alle zwei Wochen und bleibt etwa eine halbe Stunde.\n\nBesonders die Kinder warten schon an der Haltestelle. Für sie ist das Ausleihen kostenlos, Erwachsene zahlen 12 Euro im Jahr. Viele ältere Leute kommen nicht nur wegen der Bücher. „Sie wollen sich auch unterhalten“, erzählt Jansen. „Manche leben allein. Ich weiß, wem es gerade nicht gut geht.“\n\nVor ihrer Zeit im Bus hat Birte Jansen in einem Büro in Hamburg gearbeitet. Dorthin zurück möchte sie nicht. „Hier draußen kennt mich jeder. Und im Stau stehe ich auch nie!“" }],
        items: [
          { q: "Was macht Birte Jansen?", o: ["Sie verkauft Bücher.", "Sie verleiht Bücher.", "Sie schreibt Bücher."], a: 1, w: "ausleihen/verleihen = ödünç vermek; satmıyor." },
          { q: "Wie oft kommt der Bus in ein Dorf?", o: ["Zweimal pro Woche", "Alle zwei Wochen", "Einmal im Jahr"], a: 1, w: "\"alle zwei Wochen\" = iki haftada bir (haftada iki değil)." },
          { q: "Wer bezahlt nichts?", o: ["Kinder", "Erwachsene", "Ältere Leute"], a: 0, w: "\"Für sie [die Kinder] ist das Ausleihen kostenlos.\"" },
          { q: "Warum kommen viele ältere Leute auch zum Bus?", o: ["Sie möchten mitfahren.", "Sie möchten reden.", "Sie möchten Filme sehen."], a: 1, w: "sich unterhalten = sohbet etmek ≈ reden." },
          { q: "Früher hat Frau Jansen …", o: ["in einer Großstadt gearbeitet.", "in einer Bibliothek gearbeitet.", "als Busfahrerin in Husum gearbeitet."], a: 0, w: "Hamburg'da bir büroda çalışmış." }
        ]},
      { texts: [{ h: "Klinik am Park – Wegweiser", b: "5. Stock: Cafeteria mit Dachterrasse, Kapelle, Seminarraum\n4. Stock: Kinderstation, Spielzimmer, Elternzimmer\n3. Stock: Frauenklinik, Geburten, Babyfotos\n2. Stock: Operationen, Intensivstation (Besuch nur nach Anmeldung)\n1. Stock: Augen, Hals-Nasen-Ohren, Zahnmedizin, Labor\nErdgeschoss: Notaufnahme, Anmeldung, Apotheke, Blumen und Zeitschriften\nUntergeschoss: Röntgen, Physiotherapie, Parkhaus" }],
        items: [
          { q: "Sie können nicht gut hören und haben einen Termin.", o: ["1. Stock", "2. Stock", "anderer Stock"], a: 0, w: "Hals-Nasen-Ohren = kulak burun boğaz, 1. kat." },
          { q: "Ihre Freundin hat gestern ein Baby bekommen. Sie möchten sie besuchen.", o: ["4. Stock", "3. Stock", "anderer Stock"], a: 1, w: "Doğum servisi 3. kat; 4. kat çocuk servisi." },
          { q: "Sie möchten Medikamente kaufen.", o: ["1. Stock", "Untergeschoss", "anderer Stock"], a: 2, w: "Apotheke zemin katta → anderer Stock." },
          { q: "Sie möchten etwas trinken und warten.", o: ["Erdgeschoss", "5. Stock", "anderer Stock"], a: 1, w: "Cafeteria 5. katta." },
          { q: "Ihr Rücken tut weh. Sie sollen dort Übungen machen.", o: ["Untergeschoss", "2. Stock", "anderer Stock"], a: 0, w: "Physiotherapie = fizik tedavi, bodrum kat." }
        ]},
      { texts: [{ h: "E-Mail von Nora", b: "Liebe Pinar,\n\nwie geht es dir? Ich hoffe, dein Fuß tut nicht mehr weh!\n\nStell dir vor: Ich habe letzte Woche meinen alten Deutschlehrer getroffen, Herrn Sommer! Er hat mich im Supermarkt sofort erkannt. Er arbeitet nicht mehr an der Schule, sondern reist viel. Wir haben über eine Stunde gesprochen, und mein Eis ist in der Tasche geschmolzen.\n\nDabei hatte ich eine Idee: Wir könnten ein Klassentreffen organisieren! Es ist schon zehn Jahre her, dass wir die Schule beendet haben. Ich habe schon mit fünf Leuten telefoniert, alle finden es super. Als Termin schlage ich den 20. September vor. Ein Restaurant ist vielleicht zu teuer für alle. Aber bei meinen Eltern im Garten ist viel Platz.\n\nHilfst du mir? Du kannst so gut gestalten. Vielleicht machst du die Einladungskarten? Ich kümmere mich um das Essen.\n\nSchreib mir bald!\nDeine Nora" }],
        items: [
          { q: "Wo hat Nora Herrn Sommer getroffen?", o: ["In der Schule", "Beim Einkaufen", "Auf einer Reise"], a: 1, w: "\"im Supermarkt\" = alışveriş sırasında." },
          { q: "Was macht Herr Sommer jetzt?", o: ["Er unterrichtet Deutsch.", "Er arbeitet im Supermarkt.", "Er ist oft unterwegs."], a: 2, w: "\"reist viel\" ≈ oft unterwegs; artık öğretmenlik yapmıyor." },
          { q: "Nora möchte …", o: ["alte Mitschüler wiedersehen.", "eine neue Schule besuchen.", "eine Reise machen."], a: 0, w: "Klassentreffen = sınıf buluşması." },
          { q: "Wo soll das Treffen sein?", o: ["Im Restaurant", "Im Garten von Noras Eltern", "In der Schule"], a: 1, w: "Restoran pahalı; ailesinin bahçesinde yer çok." },
          { q: "Was soll Pinar machen?", o: ["Das Essen kochen", "Alle anrufen", "Karten für die Einladung machen"], a: 2, w: "\"Vielleicht machst du die Einladungskarten?\"" }
        ]},
      { lead: "Welche Anzeige passt? Für eine Person gibt es keine passende Anzeige → X.",
        texts: [
          { h: "a", b: "www.job-am-abend.example\nMinijobs ab 17 Uhr: Kino, Restaurant, Supermarkt. Auch ohne Erfahrung." },
          { h: "b", b: "www.ferienhaus-nordsee.example\nHäuser für 4 bis 8 Personen, direkt am Strand. Hunde willkommen!" },
          { h: "c", b: "www.uhren-reparatur.example\nWir reparieren alte und neue Uhren. Per Post schicken oder im Laden abgeben." },
          { h: "d", b: "www.führerschein-schnell.example\nIn drei Wochen zum Führerschein! Theorie auch auf Türkisch, Arabisch und Englisch." },
          { h: "e", b: "www.theaterkids.example\nTheater spielen in den Sommerferien. Für Kinder von 8 bis 14, Montag bis Freitag, mit Mittagessen." },
          { h: "f", b: "www.bio-kiste.example\nObst und Gemüse vom Bauernhof direkt nach Hause. Jede Woche neu, jederzeit kündbar." }
        ],
        pool: ["a", "b", "c", "d", "e", "f", "X"],
        items: [
          { q: "Yusuf möchte Auto fahren lernen. Sein Deutsch ist noch nicht so gut.", a: 3, w: "Ehliyet kursu, teorisi Türkçe de var." },
          { q: "Frau Lange arbeitet im August und sucht etwas für ihren zehnjährigen Sohn.", a: 4, w: "Yaz tatilinde 8–14 yaş, hafta içi, öğle yemekli." },
          { q: "Mia studiert am Vormittag und braucht etwas Geld.", a: 0, w: "17:00'den sonra ek iş (Minijob)." },
          { q: "Familie Koch möchte mit ihrem Hund ans Meer fahren.", a: 1, w: "\"direkt am Strand. Hunde willkommen!\"" },
          { q: "Herr Aslan sucht eine neue, moderne Armbanduhr für seine Frau.", a: 6, w: "c yalnızca tamir ediyor, saat satmıyor → X." }
        ]}
    ],
    schreiben: { tasks: ["w_a2_sport_sms", "w_a2_landlord"] }
  }
]);
