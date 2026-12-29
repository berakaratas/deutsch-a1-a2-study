window.GOETHE_DATA = {
  speaking: [
    {
      id: "a1_intro",
      level: "A1",
      part: "Teil 1",
      title: "Sich vorstellen",
      trTitle: "Kendini Tanıtma",
      role: "Prüfer/in (Sınav Görevlisi)",
      situationDe: "Stellen Sie sich kurz vor: Name, Alter, Land, Wohnort, Sprachen, Beruf und Hobby.",
      situationTr: "Kendini kısaca tanıt: isim, yaş, ülke, yaşadığın şehir, bildiğin diller, meslek ve hobi.",
      aiContext: "Du bist ein freundlicher Goethe A1 Prüfer für Teil 1 (Sich vorstellen). Stelle einfache, kurze Fragen zu Name, Alter, Herkunft, Wohnort, Sprachen, Beruf und Hobbys.",
      turns: [
        {
          botDe: "Guten Tag! Willkommen zur Prüfung. Wie heißen Sie bitte und woher kommen Sie?",
          botTr: "İyi günler! Sınava hoş geldiniz. Adınız nedir ve nerelisiniz?",
          hint: "Adını ve geldiğin ülkeyi/şehri söyle.",
          keywords: ["ich heiße", "mein name", "ich bin", "komme aus", "aus der", "aus dem"],
          sampleReply: "Guten Tag! Ich heiße Deniz und ich komme aus der Türkei, aus Istanbul.",
          redemittel: ["Ich heiße ...", "Mein Name ist ...", "Ich komme aus der Türkei."]
        },
        {
          botDe: "Schön! Und wo wohnen Sie jetzt? Wie alt sind Sie?",
          botTr: "Güzel! Peki şimdi nerede yaşıyorsunuz? Kaç yaşındasınız?",
          hint: "Şehrini ('Ich wohne in ...') ve yaşını ('Ich bin ... Jahre alt') söyle.",
          keywords: ["wohne in", "lebe in", "jahre alt", "ich bin"],
          sampleReply: "Ich wohne jetzt in Ankara und ich bin 24 Jahre alt.",
          redemittel: ["Ich wohne in ...", "Ich bin ... Jahre alt."]
        },
        {
          botDe: "Welche Sprachen sprechen Sie?",
          botTr: "Hangi dilleri konuşuyorsunuz?",
          hint: "Türkçe, İngilizce, biraz Almanca gibi dillerden bahset.",
          keywords: ["spreche", "türkisch", "englisch", "deutsch", "ein bisschen"],
          sampleReply: "Ich spreche Türkisch, Englisch und ein bisschen Deutsch.",
          redemittel: ["Ich spreche Türkisch und ...", "Ich lerne gerade Deutsch."]
        },
        {
          botDe: "Was sind Sie von Beruf? Oder studieren Sie?",
          botTr: "Mesleğiniz nedir? Yoksa üniversitede mi okuyorsunuz?",
          hint: "Mesleğini veya öğrenci olduğunu belirt.",
          keywords: ["beruf", "arbeite", "student", "studiere", "bin", "schüler", "ingenieur", "lehrer", "arzt"],
          sampleReply: "Ich bin Studentin und studiere Informatik.",
          redemittel: ["Ich bin ... von Beruf.", "Ich arbeite als ...", "Ich studiere ..."]
        },
        {
          botDe: "Und was sind Ihre Hobbys in der Freizeit?",
          botTr: "Boş zamanlarınızdaki hobileriniz nelerdir?",
          hint: "Sevdiğin 1-2 aktiviteyi 'gern' ile söyle.",
          keywords: ["hobby", "gern", "lesen", "musik", "sport", "kochen", "reisen", "spielen", "filme", "schwimmen", "laufen"],
          sampleReply: "Meine Hobbys sind Musik hören, lesen und Sport machen.",
          redemittel: ["Meine Hobbys sind ...", "In meiner Freizeit ... ich gern."]
        }
      ],
      closingDe: "Vielen Dank! Das war sehr gut. Teil 1 ist fertig!",
      closingTr: "Çok teşekkürler! Gayet iyiydi. Bölüm 1 tamamlandı!"
    },
    {
      id: "a1_food",
      level: "A1",
      part: "Teil 2",
      title: "Essen & Trinken",
      trTitle: "Yemek & İçecek (Soru-Cevap)",
      role: "Gesprächspartner/in",
      situationDe: "Thema: Essen und Trinken. Antworten Sie auf die Fragen Ihres Partners.",
      situationTr: "Konu: Yemek ve içecekler. Partnerinin sorularına kısa ve doğru Almanca cümlelerle cevap ver.",
      aiContext: "Du bist ein freundlicher Goethe A1 Prüfungspartner beim Thema 'Essen und Trinken' (Teil 2). Stelle kurze A1-Fragen zu Frühstück, Lieblingsessen, Getränken und Kochen.",
      turns: [
        {
          botDe: "Hallo! Unser Thema ist Essen und Trinken. Was frühstücken Sie gern?",
          botTr: "Merhaba! Konumuz yemek ve içecek. Kahvaltıda ne yemeyi seversiniz?",
          hint: "Kahvaltıda yediğin 1-2 şeyi söyle (Brot, Käse, Ei, Tee...).",
          keywords: ["frühstücke", "esse", "trinke", "brot", "käse", "ei", "tee", "kaffee", "brötchen", "honig", "gern", "marmelade"],
          sampleReply: "Zum Frühstück esse ich gern Brot mit Käse und Eiern und trinke Tee.",
          redemittel: ["Zum Frühstück esse ich ...", "Ich trinke gern ..."]
        },
        {
          botDe: "Lecker! Was ist Ihr Lieblingsessen?",
          botTr: "Lezzetli! En sevdiğiniz yemek nedir?",
          hint: "'Mein Lieblingsessen ist ...' kalıbını kullan.",
          keywords: ["lieblingsessen", "mag", "esse gern", "suppe", "nudeln", "pizza", "salat", "fisch", "fleisch", "reis", "döner", "kebab"],
          sampleReply: "Mein Lieblingsessen ist Nudeln mit Tomatensoße.",
          redemittel: ["Mein Lieblingsessen ist ...", "Ich esse sehr gern ..."]
        },
        {
          botDe: "Kochen Sie oft zu Hause oder essen Sie lieber im Restaurant?",
          botTr: "Sık sık evde mi yemek yaparsınız yoksa restoranda mı yemeyi tercih edersiniz?",
          hint: "'Ich koche gern zu Hause' veya 'Ich esse lieber im Restaurant' de.",
          keywords: ["koche", "hause", "restaurant", "lieber", "oft", "manchmal", "selten", "immer"],
          sampleReply: "Ich koche oft zu Hause, aber am Wochenende esse ich gern im Restaurant.",
          redemittel: ["Ich koche oft zu Hause.", "Am Wochenende gehe ich ins Restaurant."]
        },
        {
          botDe: "Was trinken Sie am liebsten? Kaffee oder Tee?",
          botTr: "En çok ne içmeyi seversiniz? Kahve mi çay mı?",
          hint: "Tercihini 'lieber' veya 'am liebsten' ile söyle.",
          keywords: ["trinke", "kaffee", "tee", "wasser", "saft", "milch", "lieber", "am liebsten"],
          sampleReply: "Ich trinke am liebsten Tee ohne Zucker.",
          redemittel: ["Ich trinke am liebsten ...", "Ich trinke lieber ... als ..."]
        }
      ],
      closingDe: "Super! Jetzt sind Sie dran, im echten Examen Fragen zu stellen.",
      closingTr: "Süper! Gerçek sınavda aynı şekilde sen de partnerine soru soracaksın."
    },
    {
      id: "a1_daily",
      level: "A1",
      part: "Teil 2",
      title: "Alltag & Freizeit",
      trTitle: "Günlük Hayat & Boş Zaman",
      role: "Gesprächspartner/in",
      situationDe: "Sprechen Sie über Ihren Tagesablauf und was Sie am Wochenende machen.",
      situationTr: "Günlük rutininden ve hafta sonu neler yaptığından bahset.",
      aiContext: "Du bist ein Goethe A1 Partner beim Thema Alltag und Freizeit. Frage einfach nach Uhrzeiten, Arbeit/Schule und Wochenende.",
      turns: [
        {
          botDe: "Wann stehen Sie unter der Woche normalerweise auf?",
          botTr: "Hafta içi normalde saat kaçta kalkarsınız?",
          hint: "Saat kullanarak cevap ver ('um sieben Uhr').",
          keywords: ["stehe", "auf", "uhr", "morgens", "halb", "früh", "spät"],
          sampleReply: "Unter der Woche stehe ich um sieben Uhr auf.",
          redemittel: ["Ich stehe um ... Uhr auf.", "Ich stehe meistens um halb acht auf."]
        },
        {
          botDe: "Wie kommen Sie zur Arbeit oder zur Schule?",
          botTr: "İşe veya okula nasıl gidersiniz?",
          hint: "Ulaşım aracını 'mit dem/der' veya 'zu Fuß' ile söyle.",
          keywords: ["bus", "zug", "bahn", "auto", "fahrrad", "fuß", "fahre", "gehe", "metro", "u-bahn"],
          sampleReply: "Ich fahre mit dem Bus oder gehe zu Fuß.",
          redemittel: ["Ich fahre mit dem Bus.", "Ich gehe zu Fuß."]
        },
        {
          botDe: "Was machen Sie gern am Wochenende?",
          botTr: "Hafta sonu neler yapmayı seversiniz?",
          hint: "Birlikte yaptığın veya sevdiğin hafta sonu aktivitelerini söyle.",
          keywords: ["wochenende", "treffe", "freunde", "spazieren", "kino", "schlafe", "sport", "musik", "lesen", "familie", "gern", "lernen"],
          sampleReply: "Am Wochenende treffe ich meine Freunde und gehe im Park spazieren.",
          redemittel: ["Am Wochenende ... ich gern.", "Ich treffe Freunde."]
        },
        {
          botDe: "Wann gehen Sie abends ins Bett?",
          botTr: "Akşamları saat kaçta yatarsınız?",
          hint: "'Ich gehe um ... Uhr ins Bett' de.",
          keywords: ["bett", "schlafen", "gehe", "uhr", "abends", "halb", "spät"],
          sampleReply: "Ich gehe meistens um elf Uhr ins Bett.",
          redemittel: ["Ich gehe um ... Uhr ins Bett.", "Ich schlafe um ... Uhr."]
        }
      ],
      closingDe: "Wunderbar! Sie haben sehr klar geantwortet.",
      closingTr: "Harika! Çok anlaşılır cevaplar verdin."
    },
    {
      id: "a1_living",
      level: "A1",
      part: "Teil 2",
      title: "Wohnen & Stadt",
      trTitle: "Ev & Şehir",
      role: "Gesprächspartner/in",
      situationDe: "Beschreiben Sie kurz Ihre Wohnung oder Ihr Haus.",
      situationTr: "Yaşadığın evi veya daireyi kısaca anlat.",
      aiContext: "Du bist ein Goethe A1 Partner beim Thema Wohnen. Frage kurz nach Wohnung/Haus, Zimmeranzahl, Balkon/Garten und Lage.",
      turns: [
        {
          botDe: "Wohnen Sie in einer Wohnung oder in einem Haus?",
          botTr: "Bir apartman dairesinde mi yoksa müstakil bir evde mi yaşıyorsunuz?",
          hint: "'Ich wohne in einer Wohnung / in einem Haus.'",
          keywords: ["wohnung", "haus", "wohne", "lebe", "wg", "zimmer"],
          sampleReply: "Ich wohne in einer Wohnung in der Stadt.",
          redemittel: ["Ich wohne in einer Wohnung.", "Ich wohne in einem Haus."]
        },
        {
          botDe: "Wie viele Zimmer hat Ihre Wohnung?",
          botTr: "Evinizin kaç odası var?",
          hint: "Oda sayısını ve varsa balkonu söyle.",
          keywords: ["zimmer", "hat", "zwei", "drei", "vier", "ein", "balkon", "küche", "bad", "groß", "klein"],
          sampleReply: "Meine Wohnung hat drei Zimmer, eine Küche und ein Bad.",
          redemittel: ["Sie hat ... Zimmer.", "Die Wohnung ist hell und ruhig."]
        },
        {
          botDe: "Gefällt Ihnen Ihre Stadt? Was gibt es dort?",
          botTr: "Şehrinizi beğeniyor musunuz? Orada neler var?",
          hint: "'Ja, es gibt Parks, Cafés...' gibi basit ifadeler kullan.",
          keywords: ["gefällt", "ja", "nein", "gibt", "park", "café", "schule", "bahnhof", "stadt", "schön", "laut", "ruhig", "supermarkt"],
          sampleReply: "Ja, meine Stadt gefällt mir sehr. Es gibt viele Cafés und einen großen Park.",
          redemittel: ["Es gibt dort ...", "Mir gefällt ... besonders."]
        }
      ],
      closingDe: "Klasse! Das Thema Wohnen klappt schon super.",
      closingTr: "Harika! Ev konusu gayet iyi gidiyor."
    },
    {
      id: "a1_requests",
      level: "A1",
      part: "Teil 3",
      title: "Bitten formulieren",
      trTitle: "Rica Etme & Yanıt Verme",
      role: "Partner/in",
      situationDe: "Formulieren Sie höfliche Bitten mit 'bitte', 'Können Sie...?' oder 'Darf ich...?'.",
      situationTr: "'bitte', 'Können Sie...?' veya 'Darf ich...?' kullanarak nazik ricalar kur.",
      aiContext: "Du übst Goethe A1 Teil 3 (Bitten formulieren und reagieren). Gib dem Lernenden Alltagssituationen (Stift, Fenster, Wasser, Foto) und reagiere freundlich auf seine Bitte.",
      turns: [
        {
          botDe: "Situation 1: Sie haben keinen Stift. Bitten Sie mich höflich um einen Stift!",
          botTr: "Durum 1: Kalemin yok. Benden nazikçe bir kalem iste!",
          hint: "'Kannst du mir bitte einen Stift geben?' veya 'Haben Sie einen Stift, bitte?'",
          keywords: ["stift", "kugelschreiber", "bleistift", "bitte", "kannst", "können", "haben", "leihen", "geben"],
          sampleReply: "Entschuldigung, können Sie mir bitte einen Stift leihen?",
          redemittel: ["Können Sie mir bitte ... geben?", "Darf ich Ihren Stift nehmen?"]
        },
        {
          botDe: "Ja, hier bitte! Situation 2: Ihnen ist sehr warm. Fragen Sie, ob ich das Fenster öffnen kann.",
          botTr: "Evet, buyurun! Durum 2: Çok sıcakladın. Pencereyi açıp açamayacağımı sor.",
          hint: "'Können Sie bitte das Fenster öffnen / aufmachen?'",
          keywords: ["fenster", "öffnen", "aufmachen", "warm", "bitte", "können", "kannst", "darf"],
          sampleReply: "Könnten Sie bitte das Fenster aufmachen? Mir ist sehr warm.",
          redemittel: ["Können Sie bitte das Fenster öffnen?", "Darf ich das Fenster aufmachen?"]
        },
        {
          botDe: "Natürlich! Situation 3: Sie haben das letzte Wort nicht verstanden. Bitten Sie mich, es zu wiederholen.",
          botTr: "Tabii! Durum 3: Son kelimeyi anlamadın. Tekrar etmemi rica et.",
          hint: "'Können Sie das bitte wiederholen?' veya 'Noch einmal langsam, bitte.'",
          keywords: ["wiederholen", "noch einmal", "langsam", "verstanden", "bitte", "wie bitte", "sagen"],
          sampleReply: "Wie bitte? Können Sie das bitte noch einmal langsam wiederholen?",
          redemittel: ["Können Sie das bitte wiederholen?", "Etwas langsamer, bitte."]
        }
      ],
      closingDe: "Perfekt! Sehr höflich und genau wie in der A1-Prüfung!",
      closingTr: "Mükemmel! Çok nazik ve tam A1 sınavı formatında!"
    },
    {
      id: "a2_person",
      level: "A2",
      part: "Teil 1",
      title: "Fragen zur Person",
      trTitle: "Kişisel Bilgiler (A2)",
      role: "Prüfer/in (A2)",
      situationDe: "Im A2 Teil 1 beantworten Sie Fragen über sich selbst mit etwas mehr Detail (Perfekt / weil).",
      situationTr: "A2 Bölüm 1'de kendinle ilgili soruları biraz daha detaylı cevapla (ör. 'weil' ile sebep, Perfekt geçmiş zaman).",
      aiContext: "Du bist ein freundlicher Goethe A2 Prüfer für Teil 1. Stelle Fragen zu Lernweg, Familie, Zukunftsplänen und Alltag.",
      turns: [
        {
          botDe: "Guten Tag! Warum lernen Sie eigentlich Deutsch?",
          botTr: "İyi günler! Neden Almanca öğreniyorsunuz?",
          hint: "'Ich lerne Deutsch, weil ...' (fiili sona koymayı unutma!).",
          keywords: ["weil", "arbeit", "studium", "deutschland", "reisen", "beruf", "spaß", "familie", "lernen", "sprache", "möchte"],
          sampleReply: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.",
          redemittel: ["Ich lerne Deutsch, weil ich ...", "Das ist wichtig für meinen Beruf."]
        },
        {
          botDe: "Das ist eine tolle Motivation! Wie lange lernen Sie schon Deutsch und wie üben Sie?",
          botTr: "Harika bir motivasyon! Ne zamandır Almanca öğreniyorsunuz ve nasıl pratik yapıyorsunuz?",
          hint: "'Ich lerne seit ... Monaten/Jahren Deutsch.' + nasıl çalıştığını söyle.",
          keywords: ["seit", "monat", "jahr", "woche", "kurs", "app", "buch", "video", "podcast", "übe", "lerne", "karten", "hören"],
          sampleReply: "Ich lerne seit sechs Monaten Deutsch und übe jeden Tag mit Lernkarten und Videos.",
          redemittel: ["Ich lerne seit ... Deutsch.", "Ich übe jeden Tag mit ..."]
        },
        {
          botDe: "Was haben Sie gestern Nachmittag gemacht?",
          botTr: "Dün öğleden sonra ne yaptınız?",
          hint: "Geçmiş zaman (Perfekt: habe/bin ... ge-...) kullan!",
          keywords: ["habe", "bin", "gemacht", "gelernt", "gegangen", "gekocht", "getroffen", "gelesen", "gesehen", "gearbeitet", "gekauft", "gespielt"],
          sampleReply: "Gestern Nachmittag habe ich Deutsch gelernt und danach einen Freund getroffen.",
          redemittel: ["Gestern habe ich ...", "Danach bin ich ... gegangen."]
        },
        {
          botDe: "Welche Pläne haben Sie für nächstes Jahr?",
          botTr: "Gelecek yıl için ne gibi planlarınız var?",
          hint: "'Ich möchte ...' veya 'Ich plane ...' ile geleceğe yönelik konuş.",
          keywords: ["möchte", "will", "plane", "reise", "prüfung", "kurs", "studieren", "arbeiten", "ziehen", "b1", "a2", "jahr"],
          sampleReply: "Nächstes Jahr möchte ich die B1-Prüfung bestehen und nach Berlin reisen.",
          redemittel: ["Nächstes Jahr möchte ich ...", "Mein Ziel ist ..."]
        }
      ],
      closingDe: "Sehr gut! Sie sprechen schon richtig flüssig auf A2-Niveau.",
      closingTr: "Çok iyi! A2 seviyesinde oldukça akıcı konuşuyorsun."
    },
    {
      id: "a2_weekend",
      level: "A2",
      part: "Teil 2",
      title: "Mein Wochenende",
      trTitle: "Hafta Sonum (Monolog + Takip)",
      role: "Prüfer/in (A2)",
      situationDe: "Erzählen Sie in 2–3 kurzen Antworten über ein typisches Wochenende.",
      situationTr: "Tipik bir hafta sonunun nasıl geçtiğini anlat.",
      aiContext: "Du bist ein Goethe A2 Prüfer für Teil 2 (Von sich erzählen). Thema: Wochenende. Stelle nette Rückfragen.",
      turns: [
        {
          botDe: "Erzählen Sie bitte: Was machen Sie normalerweise am Samstag?",
          botTr: "Lütfen anlatın: Normalde Cumartesi günleri neler yaparsınız?",
          hint: "Sabah/öğleden sonra/akşam akışını anlat (zuerst, dann, danach).",
          keywords: ["samstag", "zuerst", "dann", "danach", "einkaufen", "schlafen", "aufräumen", "freunde", "sport", "kaffee", "stadt", "markt", "putzen"],
          sampleReply: "Am Samstag schlafe ich zuerst lange, dann gehe ich einkaufen und treffe am Abend Freunde.",
          redemittel: ["Am Samstag ... ich zuerst ...", "Danach gehe ich ..."]
        },
        {
          botDe: "Klingt entspannt! Und mit wem verbringen Sie die meiste Zeit?",
          botTr: "Kulağa rahatlatıcı geliyor! En çok kiminle vakit geçiriyorsunuz?",
          hint: "Ailen, arkadaşların veya tek başına olduğunu söyle.",
          keywords: ["mit", "familie", "freund", "partner", "eltern", "allein", "schwester", "bruder", "kollegen"],
          sampleReply: "Die meiste Zeit verbringe ich mit meiner Familie oder mit engen Freunden.",
          redemittel: ["Ich verbringe die Zeit mit ...", "Wir machen gern zusammen ..."]
        },
        {
          botDe: "Wie war Ihr letztes Wochenende? Haben Sie etwas Besonderes erlebt?",
          botTr: "Geçen hafta sonunuz nasıldı? Özel bir şey yaşadınız mı?",
          hint: "Perfekt kullanarak kısaca geçen hafta sonunu anlat.",
          keywords: ["war", "habe", "bin", "schön", "ruhig", "toll", "ausflug", "kino", "restaurant", "wetter", "besucht", "gewesen", "geblieben"],
          sampleReply: "Mein letztes Wochenende war sehr schön. Am Sonntag habe ich meine Großeltern besucht.",
          redemittel: ["Letztes Wochenende war ich ...", "Ich habe ... besucht."]
        }
      ],
      closingDe: "Vielen Dank! Das war eine sehr gute Beschreibung.",
      closingTr: "Çok teşekkürler! Çok güzel bir anlatımdı."
    },
    {
      id: "a2_party",
      level: "A2",
      part: "Teil 3",
      title: "Geburtstagsparty planen",
      trTitle: "Ortak Plan: Doğum Günü Partisi",
      role: "Freund/in (A2 Partner)",
      situationDe: "Ihr Freund hat Geburtstag. Planen Sie gemeinsam eine Party: Wann? Wo? Essen/Geschenk?",
      situationTr: "Bir arkadaşının doğum günü var. Partnerinle birlikte parti planla: Ne zaman? Nerede? Yemek/hediye?",
      aiContext: "Du planst mit dem Lernenden gemeinsam eine Geburtstagsparty für einen Freund (Goethe A2 Teil 3). Reagiere auf Vorschläge und stelle Gegenfragen zu Tag/Uhrzeit, Ort, Essen/Getränke und Geschenk.",
      turns: [
        {
          botDe: "Hallo! Unsere Freundin Sara hat bald Geburtstag. Wollen wir eine Party planen? Wann hast du Zeit?",
          botTr: "Merhaba! Arkadaşımız Sara'nın yakında doğum günü var. Bir parti planlayalım mı? Ne zaman vaktin var?",
          hint: "Öneri yap: 'Wie wäre es am Samstag um ... Uhr?' veya 'Ich habe am ... Zeit.'",
          keywords: ["samstag", "sonntag", "freitag", "zeit", "uhr", "abend", "wochenende", "wie wäre es", "gut", "passt"],
          sampleReply: "Ja, tolle Idee! Ich habe am Samstag ab 18 Uhr Zeit. Passt dir das?",
          redemittel: ["Wie wäre es am Samstag?", "Ich habe am ... um ... Uhr Zeit."]
        },
        {
          botDe: "Samstag um 18 Uhr passt super! Wo sollen wir die Party machen?",
          botTr: "Cumartesi saat 18 süper uyar! Partiyi nerede yapalım?",
          hint: "Evde, bahçede, parkta veya kafede önerebilirsin.",
          keywords: ["bei mir", "bei dir", "garten", "park", "café", "restaurant", "wohnung", "hause", "können"],
          sampleReply: "Wir können die Party bei mir zu Hause machen, da habe ich viel Platz.",
          redemittel: ["Wir können bei mir feiern.", "Wie findest du den Park?"]
        },
        {
          botDe: "Super! Und was sollen wir essen und trinken? Ich kann Getränke mitbringen.",
          botTr: "Süper! Ne yiyip içelim? Ben içecekleri getirebilirim.",
          hint: "Sen de ne getirebileceğini veya pişirebileceğini öner.",
          keywords: ["pizza", "kuchen", "salat", "suppe", "kochen", "backen", "mitbringen", "kaufen", "essen", "getränke", "musik"],
          sampleReply: "Super, dann backe ich einen Kuchen und mache einen großen Salat.",
          redemittel: ["Ich bringe ... mit.", "Ich kann einen Kuchen backen."]
        },
        {
          botDe: "Und welches Geschenk kaufen wir zusammen für Sara?",
          botTr: "Peki Sara için birlikte nasıl bir hediye alalım?",
          hint: "Kitap, çiçek, kupon, parfüm gibi bir öneride bulun.",
          keywords: ["buch", "blumen", "gutschein", "tasche", "parfüm", "schokolade", "geschenk", "kaufen", "schenken", "zusammen", "idee"],
          sampleReply: "Sie liest sehr gern. Wollen wir ihr zusammen ein Buch und Blumen schenken?",
          redemittel: ["Wollen wir ... schenken?", "Das ist eine gute Idee!"]
        }
      ],
      closingDe: "Perfekt! Dann machen wir das genau so. Bis Samstag!",
      closingTr: "Mükemmel! O zaman tam böyle yapalım. Cumartesi görüşürüz!"
    },
    {
      id: "a2_trip",
      level: "A2",
      part: "Teil 3",
      title: "Ausflug planen",
      trTitle: "Ortak Plan: Hafta Sonu Gezisi",
      role: "Freund/in (A2 Partner)",
      situationDe: "Planen Sie gemeinsam einen Tagesausflug am Wochenende (Ziel, Verkehrsmittel, Treffpunkt, Essen).",
      situationTr: "Hafta sonu günübirlik bir gezi planla (gidilecek yer, ulaşım, buluşma noktası, yemek).",
      aiContext: "Du planst mit dem Lernenden einen Tagesausflug am Wochenende (Goethe A2 Teil 3). Gehe freundlich auf seine Vorschläge ein.",
      turns: [
        {
          botDe: "Hey! Das Wetter soll am Sonntag sonnig sein. Wohin wollen wir einen Ausflug machen?",
          botTr: "Hey! Pazar günü hava güneşli olacakmış. Nereye gezi yapalım?",
          hint: "Göl, dağ, deniz, orman veya başka bir şehir öner.",
          keywords: ["see", "berg", "meer", "wald", "park", "stadt", "strand", "schloss", "fahren", "gehen", "wie wäre es", "lass uns"],
          sampleReply: "Wie wäre es mit einem Ausflug an den See? Dort ist es sehr schön.",
          redemittel: ["Wie wäre es mit ...?", "Lass uns an den See fahren!"]
        },
        {
          botDe: "Schöne Idee! Wie fahren wir dorthin—mit dem Zug, mit dem Bus oder mit dem Fahrrad?",
          botTr: "Güzel fikir! Oraya nasıl gideriz — trenle mi, otobüsle mi yoksa bisikletle mi?",
          hint: "Ulaşım aracını öner ve kısa sebep ekle.",
          keywords: ["zug", "bus", "auto", "fahrrad", "bahn", "schnell", "günstig", "besser", "weil", "mit"],
          sampleReply: "Fahren wir lieber mit dem Zug, weil das schnell und bequem ist.",
          redemittel: ["Fahren wir mit dem Zug!", "Das ist schneller und günstiger."]
        },
        {
          botDe: "Einverstanden! Wann und wo treffen wir uns am Sonntag?",
          botTr: "Kabul! Pazar günü nerede ve saat kaçta buluşalım?",
          hint: "Saat ve buluşma yerini söyle (ör. 'um neun Uhr am Hauptbahnhof').",
          keywords: ["uhr", "bahnhof", "eingang", "café", "haltestelle", "treffen", "neun", "zehn", "acht", "halb", "vor"],
          sampleReply: "Treffen wir uns um neun Uhr vor dem Hauptbahnhof!",
          redemittel: ["Treffen wir uns um ... Uhr vor ...", "Passt dir neun Uhr?"]
        }
      ],
      closingDe: "Abgemacht! Ich freue mich schon auf Sonntag!",
      closingTr: "Anlaştık! Pazar gününü şimdiden dört gözle bekliyorum!"
    }
  ],

  forms: [
    {
      id: "form_hotel",
      level: "A1",
      title: "Hotelanmeldung",
      trTitle: "Otel Kayıt Formu (A1 Teil 1)",
      scenarioDe: "Ihr Freund Kerem Yilmaz (geb. 14.05.1998, wohnt in 06100 Ankara, Türkei) möchte vom 10. bis 13. August mit seiner Frau ein Zimmer buchen. Er zahlt mit Kreditkarte.",
      scenarioTr: "Arkadaşın Kerem Yılmaz (14.05.1998 doğumlu, 06100 Ankara, Türkiye'de yaşıyor) eşiyle birlikte 10–13 Ağustos tarihleri arasında oda ayırtmak istiyor. Kredi kartıyla ödeyecek.",
      fields: [
        { id: "familienname", label: "Familienname (Soyadı)", type: "text", expected: /^y[iı]lmaz$/i, sample: "Yilmaz" },
        { id: "vorname", label: "Vorname (Adı)", type: "text", expected: /^kerem$/i, sample: "Kerem" },
        { id: "plz_ort", label: "PLZ / Ort (Posta Kodu / Şehir)", type: "text", expected: /06100.*ankara|ankara/i, sample: "06100 Ankara" },
        { id: "personen", label: "Anzahl der Personen (Kişi Sayısı)", type: "select", options: ["", "1", "2", "3", "4"], expected: /^2$/, sample: "2" },
        { id: "zimmer", label: "Zimmertyp (Oda Türü)", type: "select", options: ["", "Einzelzimmer", "Doppelzimmer"], expected: /^Doppelzimmer$/, sample: "Doppelzimmer" },
        { id: "zahlung", label: "Zahlungsart (Ödeme Şekli)", type: "select", options: ["", "bar", "Kreditkarte", "Überweisung"], expected: /^Kreditkarte$/, sample: "Kreditkarte" }
      ]
    },
    {
      id: "form_course",
      level: "A1",
      title: "Anmeldung Deutschkurs",
      trTitle: "Almanca Kursu Kayıt Formu (A1 Teil 1)",
      scenarioDe: "Elif Demir (E-Mail: elif.demir@mail.com) möchte einen Deutschkurs auf dem Niveau A2 abends besuchen. Sie braucht kein Lehrbuch.",
      scenarioTr: "Elif Demir (E-posta: elif.demir@mail.com) akşam saatlerinde A2 seviye Almanca kursuna katılmak istiyor. Ders kitabına ihtiyacı yok.",
      fields: [
        { id: "name", label: "Vor- und Nachname", type: "text", expected: /elif\s+demir/i, sample: "Elif Demir" },
        { id: "email", label: "E-Mail-Adresse", type: "text", expected: /elif\.demir@mail\.com/i, sample: "elif.demir@mail.com" },
        { id: "niveau", label: "Kursniveau (Seviye)", type: "select", options: ["", "A1", "A2", "B1"], expected: /^A2$/, sample: "A2" },
        { id: "kurszeit", label: "Kurszeit (Ders Zamanı)", type: "select", options: ["", "Morgens", "Nachmittags", "Abends"], expected: /^Abends$/, sample: "Abends" },
        { id: "buch", label: "Lehrbuch bestellen?", type: "select", options: ["", "Ja", "Nein"], expected: /^Nein$/, sample: "Nein" }
      ]
    }
  ],

  writing: [
    {
      id: "w_a1_invite",
      level: "A1",
      part: "Teil 2",
      register: "informal",
      title: "Geburtstagsparty (Davet)",
      minWords: 22,
      targetWords: "yaklaşık 30 kelime",
      promptDe: "Sie feiern Ihren Geburtstag und schreiben eine E-Mail an Ihren Freund Lukas:\n• Warum schreiben Sie?\n• Wann und wo ist die Party?\n• Was soll Lukas mitbringen?",
      promptTr: "Doğum gününü kutluyorsun ve arkadaşın Lukas'a bir e-posta yazıyorsun: (1) Neden yazıyorsun? (2) Parti ne zaman ve nerede? (3) Lukas yanında ne getirmeli?",
      aiTask: "Goethe A1 Schreiben Teil 2: Einladung zur Geburtstagsparty an einen Freund (informell, ~30 Wörter). Punkte: Grund, Wann/Wo, Was mitbringen.",
      points: [
        { label: "Neden yazdığın (doğum günü / davet)", regex: /geburtstag|einlad|feiern|party/i },
        { label: "Ne zaman ve nerede olduğu (gün/saat/yer)", regex: /(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende|uhr|morgen).*(bei mir|hause|garten|park|café|restaurant|straße|wohnung|ort)|(bei mir|hause|garten|park|café|restaurant).*(montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|uhr)/i },
        { label: "Ne getirmesi gerektiği (mitbringen)", regex: /mitbringen|bring|getränk|kuchen|salat|musik|cola|saft|pizza/i }
      ],
      redemittel: [
        "Lieber Lukas,",
        "Ich feiere am Samstag meinen Geburtstag.",
        "Die Party beginnt um 19 Uhr bei mir zu Hause.",
        "Kannst du bitte Getränke mitbringen?",
        "Ich freue mich auf dich!",
        "Viele Grüße,"
      ],
      sampleDe: "Lieber Lukas,\n\nam Samstag feiere ich meinen Geburtstag und möchte dich herzlich einladen! Die Party beginnt um 19 Uhr bei mir zu Hause in der Hauptstraße 12. Kannst du bitte Musik oder etwas zu trinken mitbringen?\n\nIch freue mich auf dich!\nViele Grüße\nDeniz",
      sampleTr: "Sevgili Lukas, Cumartesi günü doğum günümü kutluyorum ve seni içtenlikle davet etmek istiyorum! Parti saat 19'da Hauptstraße 12'deki evimde başlıyor. Lütfen müzik veya içecek bir şeyler getirebilir misin? Seni görmek için sabırsızlanıyorum! Selamlar, Deniz"
    },
    {
      id: "w_a1_doctor",
      level: "A1",
      part: "Teil 2",
      register: "formal",
      title: "Termin absagen (Doktor Randevusu)",
      minWords: 22,
      targetWords: "yaklaşık 30 kelime",
      promptDe: "Sie haben am Dienstag um 10 Uhr einen Termin bei Dr. Weber, können aber nicht kommen. Schreiben Sie eine kurze E-Mail:\n• Warum schreiben Sie?\n• Entschuldigen Sie sich.\n• Fragen Sie nach einem neuen Termin.",
      promptTr: "Salı saat 10'da Dr. Weber'de randevun var ama gidemiyorsun: (1) Neden yazıyorsun? (2) Özür dile. (3) Yeni randevu sor.",
      aiTask: "Goethe A1 Schreiben Teil 2: Formelle E-Mail an eine Arztpraxis zur Terminabsage (~30 Wörter).",
      points: [
        { label: "Randevu iptali / gelememe nedeni", regex: /termin|kommen|absagen|krank|arbeit|leider|nicht/i },
        { label: "Özür dileme (Entschuldigung / tut mir leid)", regex: /entschuldig|tut mir leid|leider|verzeih/i },
        { label: "Yeni randevu talebi (neuer Termin)", regex: /neu.*termin|ander.*termin|donnerstag|freitag|nächst.*woche|wann|passt/i }
      ],
      redemittel: [
        "Sehr geehrter Herr Dr. Weber,",
        "ich habe am Dienstag um 10 Uhr einen Termin.",
        "Leider kann ich nicht kommen.",
        "Es tut mir sehr leid.",
        "Kann ich einen neuen Termin bekommen?",
        "Mit freundlichen Grüßen"
      ],
      sampleDe: "Sehr geehrter Herr Dr. Weber,\n\nich habe am Dienstag um 10 Uhr einen Termin bei Ihnen. Leider kann ich nicht kommen, weil ich arbeiten muss. Es tut mir sehr leid!\nKönnen Sie mir bitte einen neuen Termin am Freitag geben?\n\nVielen Dank und mit freundlichen Grüßen\nMert Kaya",
      sampleTr: "Sayın Dr. Weber, Salı günü saat 10'da sizde randevum var. Maalesef çalışmam gerektiği için gelemiyorum. Çok özür dilerim! Bana Cuma günü için yeni bir randevu verebilir misiniz? Çok teşekkürler ve saygılarımla, Mert Kaya"
    },
    {
      id: "w_a1_postcard",
      level: "A1",
      part: "Teil 2",
      register: "informal",
      title: "Urlaubsgruß (Tatil Mesajı)",
      minWords: 22,
      targetWords: "yaklaşık 30 kelime",
      promptDe: "Sie sind im Urlaub am Meer und schreiben eine kurze Nachricht an Ihre Freundin Anna:\n• Wo sind Sie?\n• Wie ist das Wetter?\n• Was machen Sie jeden Tag?",
      promptTr: "Deniz kenarında tatildesin ve arkadaşın Anna'ya yazıyorsun: (1) Neredesin? (2) Hava nasıl? (3) Her gün neler yapıyorsun?",
      aiTask: "Goethe A1 Schreiben Teil 2: Kurze Urlaubsnachricht an eine Freundin (~30 Wörter).",
      points: [
        { label: "Nerede olduğun (şehir/deniz/ülke)", regex: /bin in|urlaub|meer|hotel|strand|antalia|antalya|italien|spanien|hamburg|stadt/i },
        { label: "Hava durumu (Wetter)", regex: /wetter|sonn|warm|heiß|regen|kalt|wind|schön|grad/i },
        { label: "Günlük aktiviteler", regex: /schwimm|lese|esse|spazier|fotograf|besicht|schlafe|jeden tag|trinke/i }
      ],
      redemittel: [
        "Liebe Anna,",
        "ich bin gerade im Urlaub in ...",
        "Das Wetter ist wunderbar und sehr warm.",
        "Jeden Tag schwimme ich im Meer.",
        "Ich komme am Sonntag zurück.",
        "Liebe Grüße,"
      ],
      sampleDe: "Liebe Anna,\n\nviele Grüße aus Antalya! Ich bin hier eine Woche im Urlaub am Meer. Das Wetter ist fantastisch, die Sonne scheint jeden Tag und es ist 28 Grad warm. Morgens schwimme ich und abends esse ich gern Fisch im Restaurant.\n\nBis bald!\nLiebe Grüße\nSelin",
      sampleTr: "Sevgili Anna, Antalya'dan çok selamlar! Burada deniz kenarında bir hafta tatildeyim. Hava harika, güneş her gün parlıyor ve 28 derece sıcak. Sabahları yüzüyorum ve akşamları restoranda balık yemeyi seviyorum. Yakında görüşürüz! Sevgiler, Selin"
    },
    {
      id: "w_a2_late",
      level: "A2",
      part: "Teil 1",
      register: "informal",
      title: "Zu spät kommen (SMS)",
      minWords: 25,
      targetWords: "30–40 kelime",
      promptDe: "Sie sind mit Ihrem Freund Jonas um 17 Uhr verabredet, aber Ihr Bus hat Verspätung. Schreiben Sie eine SMS:\n• Entschuldigen Sie sich.\n• Sagen Sie warum Sie spät kommen.\n• Nennen Sie die neue Uhrzeit und einen Vorschlag.",
      promptTr: "Arkadaşın Jonas ile saat 17'de sözleştiniz ama otobüs rötar yaptı. Bir SMS yaz: (1) Özür dile. (2) Neden geç kalacağını söyle. (3) Yeni saat ve bir öneri belirt.",
      aiTask: "Goethe A2 Schreiben Teil 1: SMS an einen Freund wegen Verspätung (informell, 30–40 Wörter).",
      points: [
        { label: "Özür dileme", regex: /entschuldig|tut mir leid|sorry|leider/i },
        { label: "Geç kalma sebebi (otobüs/trafik/tren)", regex: /bus|zug|bahn|stau|verkehr|verspät|arbeit|weil/i },
        { label: "Yeni saat / öneri", regex: /(uhr|minuten|halb|später|viertel).*(warten|café|trinken|treffen|komme|bin)|(warten|café|trinken|treffen).*(uhr|minuten|später)/i }
      ],
      redemittel: [
        "Hallo Jonas,",
        "es tut mir total leid, aber ich komme später.",
        "Mein Bus hat leider 20 Minuten Verspätung.",
        "Ich bin gegen halb sechs da.",
        "Kannst du schon im Café warten?",
        "Bis gleich!"
      ],
      sampleDe: "Hallo Jonas,\n\nes tut mir total leid, aber ich komme heute etwas später! Mein Bus steht im Stau und hat leider 25 Minuten Verspätung. Ich bin ungefähr um 17:30 Uhr am Bahnhof. Kannst du schon ins Café gehen und dort auf mich warten? Ich lade dich auf einen Kaffee ein!\n\nBis gleich\nEmre",
      sampleTr: "Selam Jonas, çok özür dilerim ama bugün biraz geç kalacağım! Otobüsüm trafikte kaldı ve maalesef 25 dakika gecikmesi var. Yaklaşık 17:30'da garda olurum. İstersen şimdiden kafeye geçip beni orada bekleyebilir misin? Sana kahve ısmarlarım! Birazdan görüşürüz, Emre"
    },
    {
      id: "w_a2_courseinfo",
      level: "A2",
      part: "Teil 2",
      register: "formal",
      title: "Informationen zum Deutschkurs",
      minWords: 38,
      targetWords: "45–60 kelime",
      promptDe: "Sie möchten einen A2-Deutschkurs besuchen und schreiben eine E-Mail an die Sprachschule:\n• Warum schreiben Sie? (Welches Niveau?)\n• Fragen Sie nach Terminen und Uhrzeiten.\n• Fragen Sie nach dem Preis und der Anmeldung.",
      promptTr: "Bir A2 Almanca kursuna katılmak istiyorsun ve dil okuluna resmi bir e-posta yazıyorsun: (1) Neden yazıyorsun ve hangi seviye? (2) Tarih ve saatleri sor. (3) Fiyatı ve kaydı sor.",
      aiTask: "Goethe A2 Schreiben Teil 2: Formelle E-Mail an eine Sprachschule mit Fragen zu Niveau A2, Kurszeiten, Preis und Anmeldung (45–60 Wörter).",
      points: [
        { label: "İlgi & seviye belirtme (A2)", regex: /deutschkurs|kurs|a2|interessier|möchte.*besuchen/i },
        { label: "Tarih / saat sorma", regex: /wann|beginn|termin|uhrzeit|abend|morgen|tag|woche/i },
        { label: "Fiyat ve kayıt sorma", regex: /preis|kostet|kosten|euro|anmeld|bezahl|buch/i }
      ],
      redemittel: [
        "Sehr geehrte Damen und Herren,",
        "ich interessiere mich für einen Deutschkurs auf dem Niveau A2.",
        "Könnten Sie mir bitte sagen, wann der nächste Kurs beginnt?",
        "Wie viel kostet der Kurs und wie kann ich mich anmelden?",
        "Vielen Dank im Voraus für Ihre Antwort.",
        "Mit freundlichen Grüßen"
      ],
      sampleDe: "Sehr geehrte Damen und Herren,\n\nich habe in Ihrer Anzeige gesehen, dass Sie Deutschkurse anbieten. Ich möchte gern ab nächstem Monat einen A2-Kurs besuchen.\n\nKönnten Sie mir bitte schreiben, wann der Kurs beginnt und zu welchen Uhrzeiten der Unterricht stattfindet? Außerdem möchte ich wissen, wie viel der Kurs kostet und ob ich mich online anmelden kann.\n\nVielen Dank im Voraus!\nMit freundlichen Grüßen\nZeynep Aydın",
      sampleTr: "Sayın Yetkililer, ilanınızda Almanca kursları sunduğunuzu gördüm. Gelecek aydan itibaren bir A2 kursuna katılmak istiyorum. Lütfen kursun ne zaman başladığını ve derslerin hangi saatlerde olduğunu yazabilir misiniz? Ayrıca kursun fiyatını ve çevrimiçi kayıt olup olamayacağımı bilmek istiyorum. Şimdiden çok teşekkürler! Saygılarımla, Zeynep Aydın"
    },
    {
      id: "w_a2_hotel",
      level: "A2",
      part: "Teil 2",
      register: "formal",
      title: "Zimmer im Hotel reservieren",
      minWords: 38,
      targetWords: "45–60 kelime",
      promptDe: "Sie möchten ein Wochenende in München verbringen und schreiben an das Hotel 'Sonne':\n• Reisedaten und Zimmerart (wie viele Personen?)\n• Fragen nach Frühstück und Parkplatz\n• Fragen nach dem Preis",
      promptTr: "Münih'te bir hafta sonu geçirmek istiyorsun ve 'Sonne' oteline yazıyorsun: (1) Tarih, oda türü ve kişi sayısı. (2) Kahvaltı ve otopark sor. (3) Fiyat sor.",
      aiTask: "Goethe A2 Schreiben Teil 2: Formelle E-Mail zur Hotelreservierung mit Daten, Zimmerart, Frühstück/Parkplatz und Preis (45–60 Wörter).",
      points: [
        { label: "Tarih / oda / kişi sayısı", regex: /(zimmer|doppelzimmer|einzelzimmer).*(person|nacht|nächte|august|september|oktober|freitag|samstag|sonntag)|(person|nacht|nächte|wochenende).*(zimmer|reservier|buchen)/i },
        { label: "Kahvaltı veya otopark", regex: /frühstück|parkplatz|parken|halbpension|wlan/i },
        { label: "Fiyat sorma", regex: /preis|kostet|kosten|pro nacht|wie viel|euro/i }
      ],
      redemittel: [
        "Sehr geehrte Damen und Herren,",
        "ich möchte vom ... bis ... ein Doppelzimmer reservieren.",
        "Haben Sie einen Parkplatz und ist das Frühstück inklusive?",
        "Wie viel kostet eine Nacht?",
        "Mit freundlichen Grüßen"
      ],
      sampleDe: "Sehr geehrte Damen und Herren,\n\nich möchte für zwei Nächte, vom 14. bis 16. Juli, ein ruhiges Doppelzimmer für zwei Personen in Ihrem Hotel reservieren. Haben Sie in dieser Zeit noch ein Zimmer frei?\n\nKönnten Sie mir bitte auch sagen, ob das Frühstück im Preis enthalten ist und ob es einen Parkplatz gibt? Wie viel kostet das Zimmer insgesamt?\n\nMit freundlichen Grüßen\nCan Demir",
      sampleTr: "Sayın Yetkililer, otelinizde 14–16 Temmuz tarihleri arasında iki gece için iki kişilik sessiz bir çift kişilik oda ayırtmak istiyorum. Bu tarihlerde boş odanız var mı? Kahvaltının fiyata dahil olup olmadığını ve otopark bulunup bulunmadığını da söyleyebilir misiniz? Oda toplamda ne kadar tutuyor? Saygılarımla, Can Demir"
    },
    {
      id: "w_a2_neighbor",
      level: "A2",
      part: "Teil 1",
      register: "informal",
      title: "Nachbarin um Hilfe bitten",
      minWords: 28,
      targetWords: "35–45 kelime",
      promptDe: "Sie fahren eine Woche in den Urlaub. Schreiben Sie Ihrer Nachbarin Frau Berger eine kurze Nachricht:\n• Wohin und wie lange fahren Sie?\n• Bitten Sie um Hilfe (Blumen gießen / Briefkasten).\n• Bedanken Sie sich und bieten Sie etwas an.",
      promptTr: "Bir hafta tatile gidiyorsun. Komşun Frau Berger'e kısa bir not yaz: (1) Nereye ve ne kadar süre? (2) Yardım iste (çiçek sulama/posta kutusu). (3) Teşekkür et ve bir karşılık teklif et.",
      aiTask: "Goethe A2 Schreiben Teil 1: Freundliche Nachricht an die Nachbarin wegen Urlaub (Blumen/Post, Dank, Gegenangebot).",
      points: [
        { label: "Tatil yeri ve süresi", regex: /urlaub|fahre|fliege|woche|tage|reise|weg/i },
        { label: "Yardım ricası (çiçek / posta)", regex: /blumen|gießen|pflanzen|post|brief|schlüssel|paket/i },
        { label: "Teşekkür veya karşılık", regex: /danke|vielen dank|mitbringen|kuchen|kaffee|gern.*helfe/i }
      ],
      redemittel: [
        "Liebe Frau Berger,",
        "ich fahre nächste Woche für sieben Tage in den Urlaub.",
        "Könnten Sie bitte meine Blumen gießen?",
        "Ich bringe Ihnen gern etwas Kleines mit!",
        "Vielen Dank im Voraus!"
      ],
      sampleDe: "Liebe Frau Berger,\n\nnächste Woche fahre ich für eine Woche in den Urlaub ans Meer. Könnten Sie vielleicht zweimal meine Blumen gießen und die Post aus dem Briefkasten nehmen? Der Schlüssel liegt im Umschlag an Ihrer Tür.\n\nVielen Dank für Ihre liebe Hilfe! Ich bringe Ihnen gern etwas Schönes mit.\nHerzliche Grüße\nEce",
      sampleTr: "Sevgili Frau Berger, gelecek hafta bir haftalığına deniz kenarına tatile gidiyorum. Acaba iki kez çiçeklerimi sulayıp posta kutusundaki mektupları alabilir misiniz? Anahtar kapınızdaki zarfta duruyor. Nazik yardımınız için çok teşekkürler! Size güzel bir şey getireceğim. İçten selamlar, Ece"
    }
  ],

  phrases: [
    {
      cat: "Selamlama & Kapanış (Schreiben)",
      items: [
        ["Liebe Anna, / Lieber Lukas,", "Sevgili Anna, / Sevgili Lukas, (samimi hitap — ardından virgül, sonraki satır küçük harfle başlar!)"],
        ["Sehr geehrte Damen und Herren,", "Sayın Yetkililer, (resmi hitap — şirket/okul/otel için)"],
        ["Viele Grüße / Liebe Grüße", "Çok selamlar / Sevgiler (samimi kapanış)"],
        ["Mit freundlichen Grüßen", "Saygılarımla (resmi kapanış — virgül konmaz)"],
        ["Vielen Dank im Voraus!", "Şimdiden çok teşekkürler!"]
      ]
    },
    {
      cat: "Kendini Tanıtma (Sprechen A1–A2 Teil 1)",
      items: [
        ["Ich komme aus der Türkei und wohne in ...", "Türkiye'den geliyorum ve ...'da yaşıyorum."],
        ["Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", "Almanca öğreniyorum çünkü Almanya'da çalışmak istiyorum."],
        ["Ich lerne seit ... Monaten Deutsch.", "... aydır Almanca öğreniyorum."],
        ["In meiner Freizeit höre ich gern Musik.", "Boş zamanımda müzik dinlemeyi severim."]
      ]
    },
    {
      cat: "Birlikte Plan Yapma (A2 Teil 3)",
      items: [
        ["Hast du am Samstag Zeit?", "Cumartesi günü vaktin var mı?"],
        ["Wie wäre es um 18 Uhr?", "Saat 18'e ne dersin?"],
        ["Das ist eine tolle Idee!", "Bu harika bir fikir!"],
        ["Ja, das passt mir gut.", "Evet, bu bana iyi uyar."],
        ["Ich kann Getränke mitbringen.", "Ben içecek getirebilirim."],
        ["Einverstanden! Dann treffen wir uns dort.", "Anlaştık! O zaman orada buluşuruz."]
      ]
    },
    {
      cat: "Rica, Özür & Tekrar İsteme",
      items: [
        ["Können Sie das bitte wiederholen?", "Bunu lütfen tekrar edebilir misiniz?"],
        ["Etwas langsamer, bitte.", "Biraz daha yavaş, lütfen."],
        ["Es tut mir sehr leid, aber ich kann nicht kommen.", "Çok üzgünüm ama gelemiyorum."],
        ["Darf ich bitte das Fenster öffnen?", "Pencereyi açabilir miyim lütfen?"]
      ]
    },
    {
      cat: "Bağlaçlar (A2 Yazma Puanı Artıranlar!)",
      items: [
        ["..., weil ich keine Zeit habe.", "... çünkü vaktim yok. (weil → fiil cümlenin EN SONUNA gider!)"],
        ["Ich denke, dass das gut ist.", "Bunun iyi olduğunu düşünüyorum. (dass → fiil sona!)"],
        ["Es regnet, deshalb bleibe ich zu Hause.", "Yağmur yağıyor, bu yüzden evde kalıyorum. (deshalb → fiil hemen ardından!)"],
        ["Ich komme gern, aber etwas später.", "Severek gelirim ama biraz daha geç."]
      ]
    }
  ],

  examInfo: [
    {
      level: "A1",
      title: "Goethe-Zertifikat A1 (Start Deutsch 1)",
      items: [
        "Hören (Dinleme): ~20 dk • 3 bölüm • Günlük kısa anons ve diyaloglar",
        "Lesen (Okuma): ~25 dk • 3 bölüm • İlanlar, mesajlar, kısa notlar",
        "Schreiben (Yazma): ~20 dk • Teil 1: Form doldurma + Teil 2: ~30 kelimelik kısa e-posta",
        "Sprechen (Konuşma): ~15 dk • Teil 1: Kendini tanıtma + Teil 2: Kartla soru-cevap + Teil 3: Rica etme",
        "Geçme notu: Toplam 100 üzerinden en az 60 puan!"
      ]
    },
    {
      level: "A2",
      title: "Goethe-Zertifikat A2",
      items: [
        "Hören (Dinleme): ~30 dk • 4 bölüm • Günlük konuşmalar, radyo ve telefon mesajları",
        "Lesen (Okuma): ~30 dk • 4 bölüm • Gazete ilanları, e-postalar, bilgilendirme metinleri",
        "Schreiben (Yazma): ~30 dk • Teil 1: SMS (~30-40 kelime) + Teil 2: Yarı resmi/resmi e-posta (~45-60 kelime)",
        "Sprechen (Konuşma): ~15 dk • Teil 1: Kişisel sorular + Teil 2: Bir konu hakkında konuşma + Teil 3: Ortak plan yapma",
        "İpucu: Geçmiş zaman (Perfekt) ve 'weil / dass / deshalb' bağlaçları A2'de yüksek puan getirir!"
      ]
    }
  ]
};
