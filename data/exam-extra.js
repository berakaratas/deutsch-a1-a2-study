// Sınav biçimi + taktikler, ek yazma görevleri/formlar ve konuşma kartları (tamamı özgün içerik)
window.EXAM_META = {
  A1: {
    name: "Goethe-Zertifikat A1: Start Deutsch 1",
    pass: "Toplam 100 puandan en az 60 puan gerekir. Yazılı kısım 75, konuşma 25 puandır.",
    hoeren: { min: 20, teile: [
      { title: "Kısa diyaloglar", plays: 2, de: "Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.", tip: "Önce soruyu ve üç seçeneği oku. İlk duyduğun sayı veya kelime çoğu zaman tuzaktır; karar genelde son cümlededir." },
      { title: "Anonslar", plays: 1, de: "Kreuzen Sie an: Richtig oder Falsch. Sie hören jeden Text einmal.", tip: "Yalnızca bir kez dinletilir. Cümledeki anahtar kelimenin (yer, saat, kişi) altını çiz ve sadece ona odaklan." },
      { title: "Telefon mesajları", plays: 2, de: "Was ist richtig? Kreuzen Sie an: a, b oder c. Sie hören jeden Text zweimal.", tip: "\"nicht …, sondern …\", \"aber\" ve \"leider\" kelimelerinden sonrası cevabı verir." }
    ]},
    lesen: { min: 25, teile: [
      { title: "Kısa mektup ve mesajlar", de: "Lesen Sie die beiden Texte und die Aufgaben. Kreuzen Sie an: Richtig oder Falsch.", tip: "Önce soruyu oku, sonra metinde yerini bul. Aynı kelimeyi görmek yetmez; cümlenin anlamını karşılaştır." },
      { title: "İlanlar: a mı b mi?", de: "Wo finden Sie Informationen? Kreuzen Sie an: a oder b.", tip: "Durumdaki iki koşulu bul (ör. ucuz + pazar günü). İkisini de karşılayan ilan doğrudur." },
      { title: "Tabelalar ve duyurular", de: "Lesen Sie die Texte und die Aufgaben. Kreuzen Sie an: Richtig oder Falsch.", tip: "nur, bis, ab, erst, nicht gibi küçük kelimeler cevabı değiştirir." }
    ]},
    schreiben: { min: 20, teile: [
      { title: "Form doldurma (5 bilgi)", tip: "Bilgileri metinden aynen kopyala. Beş puan en kolay buradan gelir." },
      { title: "Kısa mesaj, yaklaşık 30 kelime", tip: "Üç maddenin her birine en az bir cümle yaz. Hitap ve kapanışı unutma. Kabaca 12 dakika ayır." }
    ]},
    sprechen: { min: 15, teile: [
      { title: "Kendini tanıtma", tip: "7 bilgiyi ezberden değil akıcı söyle. Adını harflemeyi ve bir telefon numarasını söylemeyi çalış." },
      { title: "Kelime kartıyla soru-cevap", tip: "Karttaki kelimeyle basit bir soru kur: Was / Wann / Wo … ? Cevabı tam cümleyle ver." },
      { title: "Rica etme ve yanıtlama", tip: "Können Sie …, bitte? / Kann ich … haben? kalıpları neredeyse her karta uyar." }
    ]}
  },
  A2: {
    name: "Goethe-Zertifikat A2",
    pass: "Toplam 100 puandan en az 60 puan gerekir: yazılı bölümlerden en az 45 / 75 ve konuşmadan en az 15 / 25.",
    hoeren: { min: 30, teile: [
      { title: "Radyo, telefon, anons", plays: 2, de: "Sie hören fünf kurze Texte. Sie hören jeden Text zweimal. Wählen Sie die richtige Lösung a, b oder c.", tip: "İlk dinlemede konuyu, ikincide sorunun cevabını yakala." },
      { title: "Uzun diyalog: eşleştirme", plays: 1, de: "Sie hören ein Gespräch. Sie hören den Text einmal. Wählen Sie für jede Aufgabe das passende Bild.", tip: "Yalnızca bir kez dinletilir. Sıra, sorulardaki sırayla gider. Önce önerilen şey sık sık reddedilir; son kararı bekle." },
      { title: "Beş kısa diyalog", plays: 1, de: "Sie hören fünf kurze Gespräche. Sie hören jeden Text einmal. Wählen Sie die richtige Lösung a, b oder c.", tip: "Üç seçenek de diyalogda geçer. \"aber\", \"lieber\", \"doch\" sonrası söylenene güven." },
      { title: "Radyo röportajı: Ja / Nein", plays: 2, de: "Sie hören ein Interview. Sie hören den Text zweimal. Wählen Sie Ja oder Nein.", tip: "Cümleler metindeki kelimelerle değil eş anlamlılarıyla yazılır (allein ↔ ohne Hilfe)." }
    ]},
    lesen: { min: 30, teile: [
      { title: "Gazete yazısı", de: "Sie lesen in einer Zeitung diesen Text. Wählen Sie die richtige Lösung a, b oder c.", tip: "Sorular metnin sırasını izler. Metindeki bütün sayıların neyi anlattığını kontrol et." },
      { title: "Bilgi panosu", de: "Sie lesen die Informationstafel. Lesen Sie die Aufgaben. Wählen Sie die richtige Lösung a, b oder c.", tip: "Üst kavramı düşün: Puppe → Spielwaren, Heft → Schreibwaren. Seçeneklerde yoksa \"anderer Stock\"." },
      { title: "E-posta", de: "Sie lesen eine E-Mail. Wählen Sie die richtige Lösung a, b oder c.", tip: "weil, deshalb, wegen kelimeleri \"neden\" sorularının cevabını gösterir." },
      { title: "İnternet ilanları: eşleştirme", de: "Welche Anzeige passt zu welcher Person? Für eine Aufgabe gibt es keine Lösung. Markieren Sie so: X.", tip: "Bir kişiye uygun ilan yoktur (X). Konusu benzeyen ama koşula uymayan ilana dikkat." }
    ]},
    schreiben: { min: 30, teile: [
      { title: "SMS, 20–30 kelime", tip: "Üç maddenin hepsini yaz, kısa tut. Samimi dil: du." },
      { title: "E-posta, 30–40 kelime", tip: "Resmi dil: Sie, Sehr geehrte … ve Mit freundlichen Grüßen. weil veya deshalb ile bir bağlaç kullan." }
    ]},
    sprechen: { min: 15, teile: [
      { title: "Kartlarla tanışma soruları", tip: "Dört karttan dört soru sorarsın ve dört soruya cevap verirsin. Tek kelimeyle değil 1–2 cümleyle yanıtla." },
      { title: "Hayatından bahsetme", tip: "Karttaki dört ipucunun her birine iki cümle kur. zuerst, dann, weil ile bağla." },
      { title: "Birlikte plan yapma", tip: "Takvimindeki boş saatleri söyle, öner, reddet, gerekçe ver ve sonunda anlaşın." }
    ]}
  }
};

(() => {
  const D = window.GOETHE_DATA;
  if (!D) return;

  D.forms.push(
    {
      id: "form_library", level: "A1", title: "Anmeldung Stadtbibliothek", trTitle: "Kütüphane Kayıt Formu",
      scenarioDe: "Ihre Freundin Nesrin Aksu ist am 3. Februar 1994 geboren. Sie wohnt in der Rosenstraße 18 in 50667 Köln und arbeitet als Köchin. Sie möchte eine Bibliothekskarte für ein Jahr und bezahlt bar.",
      scenarioTr: "Arkadaşın Nesrin Aksu 3 Şubat 1994'te doğdu. 50667 Köln, Rosenstraße 18'de oturuyor ve aşçı olarak çalışıyor. Bir yıllık kütüphane kartı istiyor ve nakit ödüyor.",
      fields: [
        { id: "geb", label: "Geburtsdatum (Doğum tarihi)", type: "text", expected: /^0?3\.\s*(0?2\.|februar)\s*(19)?94$/i, sample: "03.02.1994" },
        { id: "strasse", label: "Straße, Hausnummer (Sokak, no)", type: "text", expected: /^rosenstra(ß|ss)e\s*18$/i, sample: "Rosenstraße 18" },
        { id: "plz", label: "Postleitzahl (Posta kodu)", type: "text", expected: /^50667$/, sample: "50667" },
        { id: "beruf", label: "Beruf (Meslek)", type: "text", expected: /^k(ö|oe)chin$/i, sample: "Köchin" },
        { id: "zahlung", label: "Zahlungsweise (Ödeme şekli)", type: "select", options: ["", "bar", "Karte", "Überweisung"], expected: /^bar$/, sample: "bar" }
      ]
    },
    {
      id: "form_sport", level: "A1", title: "Anmeldung Sportverein", trTitle: "Spor Kulübü Kayıt Formu",
      scenarioDe: "Ihr Nachbar Tarik Bulut möchte seinen Sohn Efe zum Schwimmkurs anmelden. Efe ist sieben Jahre alt und geht in die zweite Klasse. Er kann nur am Mittwoch kommen. Die Telefonnummer von Herrn Bulut ist 0170 22 33 44.",
      scenarioTr: "Komşun Tarık Bulut oğlu Efe'yi yüzme kursuna kaydettirmek istiyor. Efe yedi yaşında ve ikinci sınıfa gidiyor. Yalnızca çarşamba günü gelebiliyor. Bay Bulut'un telefonu 0170 22 33 44.",
      fields: [
        { id: "vorname", label: "Vorname des Kindes (Çocuğun adı)", type: "text", expected: /^efe$/i, sample: "Efe" },
        { id: "alter", label: "Alter (Yaş)", type: "text", expected: /^(7|sieben)(\s*jahre)?(\s*alt)?$/i, sample: "7" },
        { id: "sport", label: "Sportart (Spor dalı)", type: "text", expected: /^schwimm(en|kurs)$/i, sample: "Schwimmen" },
        { id: "tag", label: "Wochentag (Gün)", type: "select", options: ["", "Montag", "Mittwoch", "Freitag"], expected: /^Mittwoch$/, sample: "Mittwoch" },
        { id: "tel", label: "Telefon der Eltern (Velinin telefonu)", type: "text", expected: /^0170[\s/-]*22\s*33\s*44$/, sample: "0170 22 33 44" }
      ]
    },
    {
      id: "form_doctor", level: "A1", title: "Neuer Patient", trTitle: "Doktor Muayenehanesi Hasta Formu",
      scenarioDe: "Ihr Kollege Pavel Novak kommt aus Tschechien und ist verheiratet. Er wohnt in Dresden, Elbweg 7. Heute ist er zum ersten Mal beim Arzt, weil er starken Husten hat. Er ist bei der Krankenkasse Vita versichert.",
      scenarioTr: "İş arkadaşın Pavel Novak Çekyalı ve evli. Dresden, Elbweg 7'de oturuyor. Şiddetli öksürüğü olduğu için bugün ilk kez doktorda. Vita sağlık sigortasında kayıtlı.",
      fields: [
        { id: "familienname", label: "Familienname (Soyadı)", type: "text", expected: /^novak$/i, sample: "Novak" },
        { id: "stand", label: "Familienstand (Medeni hâl)", type: "select", options: ["", "ledig", "verheiratet", "geschieden"], expected: /^verheiratet$/, sample: "verheiratet" },
        { id: "land", label: "Herkunftsland (Geldiği ülke)", type: "text", expected: /^tschechien$/i, sample: "Tschechien" },
        { id: "kasse", label: "Krankenkasse (Sağlık sigortası)", type: "text", expected: /^(krankenkasse\s+)?vita$/i, sample: "Vita" },
        { id: "problem", label: "Was fehlt Ihnen? (Şikâyet)", type: "text", expected: /husten/i, sample: "Husten" }
      ]
    }
  );

  const A1 = { level: "A1", part: "Teil 2", minWords: 22, targetWords: "yaklaşık 30 kelime" };
  const SMS = { level: "A2", part: "Teil 1", minWords: 20, maxWords: 30, targetWords: "20–30 kelime", register: "informal" };
  const MAIL = { level: "A2", part: "Teil 2", minWords: 30, maxWords: 40, targetWords: "30–40 kelime", register: "formal" };

  D.writing.push(
    { ...A1, id: "w_a1_courseabsage", register: "formal", title: "Kursa Gelememe (Öğretmene)",
      promptDe: "Sie können morgen nicht zum Deutschkurs kommen. Schreiben Sie an Ihre Lehrerin, Frau Lehmann:\n• Warum schreiben Sie?\n• Warum können Sie nicht kommen?\n• Fragen Sie nach den Hausaufgaben.",
      promptTr: "Yarın Almanca kursuna gelemiyorsun. Öğretmenin Bayan Lehmann'a yaz: neden yazdığını, neden gelemediğini belirt ve ödevleri sor.",
      aiTask: "Goethe A1 Schreiben Teil 2: E-Mail an die Lehrerin: Fehlen im Kurs, Grund, Frage nach Hausaufgaben (~30 Wörter).",
      points: [
        { label: "Yarın gelemeyeceğin", regex: /nicht.*(kommen|kurs|teilnehmen)|(kommen|kurs).*nicht/i },
        { label: "Gelememe nedeni", regex: /krank|fieber|arzt|termin|arbeit|kind|sohn|tochter|muss|besuch|schmerz/i },
        { label: "Ödevleri sorma", regex: /hausaufgabe|aufgabe|seite|übung/i }
      ],
      redemittel: ["Liebe Frau Lehmann,", "leider kann ich morgen nicht zum Kurs kommen.", "Ich habe einen Termin beim Arzt.", "Können Sie mir bitte die Hausaufgaben schicken?", "Viele Grüße"],
      sampleDe: "Liebe Frau Lehmann,\n\nleider kann ich morgen nicht zum Kurs kommen. Mein Sohn ist krank und ich muss mit ihm zum Arzt gehen. Können Sie mir bitte die Hausaufgaben schicken?\n\nVielen Dank und viele Grüße\nAylin Koç",
      sampleTr: "Sevgili Bayan Lehmann, maalesef yarın kursa gelemiyorum. Oğlum hasta ve onunla doktora gitmem gerekiyor. Bana ödevleri gönderebilir misiniz lütfen? Çok teşekkürler ve selamlar, Aylin Koç" },
    { ...A1, id: "w_a1_tourist", register: "formal", title: "Turizm Ofisinden Bilgi",
      promptDe: "Sie möchten im August Dresden besuchen. Schreiben Sie an die Touristeninformation:\n• Warum schreiben Sie?\n• Bitten Sie um Informationen über Museen und Theater.\n• Fragen Sie nach Hotels.",
      promptTr: "Ağustosta Dresden'i ziyaret etmek istiyorsun. Turizm ofisine yaz: neden yazdığını söyle, müze ve tiyatrolar hakkında bilgi iste, otelleri sor.",
      aiTask: "Goethe A1 Schreiben Teil 2: E-Mail an die Touristeninformation Dresden: Reise im August, Informationen über Museen/Theater, Hotels (~30 Wörter).",
      points: [
        { label: "Ağustosta Dresden'e geleceğin", regex: /august|dresden/i },
        { label: "Müze / tiyatro bilgisi isteme", regex: /museum|museen|theater|kultur|film|information/i },
        { label: "Otelleri sorma", regex: /hotel|zimmer|übernacht|pension/i }
      ],
      redemittel: ["Sehr geehrte Damen und Herren,", "ich möchte im August nach Dresden kommen.", "Können Sie mir bitte Informationen über Museen schicken?", "Ich brauche auch ein Hotel.", "Mit freundlichen Grüßen"],
      sampleDe: "Sehr geehrte Damen und Herren,\n\nich komme im August nach Dresden. Können Sie mir bitte Informationen über Museen und Theater schicken? Ich suche auch ein Hotel. Haben Sie Adressen von billigen Hotels?\n\nMit freundlichen Grüßen\nOkan Şen",
      sampleTr: "Sayın yetkililer, ağustosta Dresden'e geliyorum. Bana müzeler ve tiyatrolar hakkında bilgi gönderebilir misiniz lütfen? Ayrıca bir otel arıyorum. Ucuz otellerin adresleri var mı? Saygılarımla, Okan Şen" },
    { ...A1, id: "w_a1_visit", register: "informal", title: "Arkadaşını Ziyaret",
      promptDe: "Ihre Freundin Clara wohnt in Hamburg. Sie möchten sie besuchen. Schreiben Sie ihr:\n• Wann kommen Sie?\n• Was möchten Sie zusammen machen?\n• Wo können Sie schlafen?",
      promptTr: "Arkadaşın Clara Hamburg'da oturuyor. Onu ziyaret etmek istiyorsun. Ne zaman geleceğini, birlikte ne yapmak istediğini yaz ve nerede kalabileceğini sor.",
      aiTask: "Goethe A1 Schreiben Teil 2: E-Mail an Freundin: Besuch in Hamburg, Wann, gemeinsame Aktivität, Übernachtung (~30 Wörter).",
      points: [
        { label: "Ne zaman geleceğin", regex: /montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|wochenende|woche|januar|februar|märz|april|mai|juni|juli|august|september|oktober|november|dezember|uhr/i },
        { label: "Birlikte yapmak istediğin", regex: /möchte|gehen|sehen|besichtig|essen|kochen|hafen|museum|kino|einkaufen|wollen wir/i },
        { label: "Nerede uyuyacağın", regex: /schlafen|übernacht|sofa|hotel|bei dir/i }
      ],
      redemittel: ["Liebe Clara,", "ich möchte dich gern besuchen.", "Ich komme am Freitag um 16 Uhr.", "Wollen wir zusammen den Hafen sehen?", "Kann ich bei dir schlafen?", "Liebe Grüße"],
      sampleDe: "Liebe Clara,\n\nich komme am Freitag nach Hamburg und bleibe bis Sonntag. Ich möchte mit dir den Hafen sehen und Fisch essen. Kann ich bei dir schlafen oder brauche ich ein Hotel?\n\nLiebe Grüße\nMelis",
      sampleTr: "Sevgili Clara, cuma günü Hamburg'a geliyorum ve pazara kadar kalıyorum. Seninle limanı görmek ve balık yemek istiyorum. Sende uyuyabilir miyim yoksa otele mi ihtiyacım var? Sevgiler, Melis" },

    { ...SMS, id: "w_a2_moving_sms", title: "Taşınmada Yardım (SMS)",
      promptDe: "Sie ziehen am Samstag um und brauchen Hilfe. Schreiben Sie eine SMS an Ihren Freund Leon:\n• Erklären Sie, warum Sie schreiben.\n• Bitten Sie um Hilfe und nennen Sie die Uhrzeit.\n• Sagen Sie, was es danach zu essen gibt.",
      promptTr: "Cumartesi taşınıyorsun ve yardıma ihtiyacın var. Arkadaşın Leon'a SMS yaz: neden yazdığını açıkla, saat vererek yardım iste, sonrasında ne yeneceğini söyle.",
      aiTask: "Goethe A2 Schreiben Teil 1: SMS an Freund: Umzug, Bitte um Hilfe mit Uhrzeit, Essen danach (informell, 20–30 Wörter).",
      points: [
        { label: "Taşındığın", regex: /umzug|umzieh|ziehe|neue wohnung|umgezogen/i },
        { label: "Yardım ricası ve saat", regex: /(helf|hilf|hilfe).*(uhr|halb|morgen|vormittag|mittag)|(uhr|halb|vormittag|mittag).*(helf|hilf|hilfe)/i },
        { label: "Sonrasında yemek", regex: /pizza|essen|koche|grill|suppe|kuchen|döner|salat/i }
      ],
      redemittel: ["Hallo Leon,", "ich ziehe am Samstag um.", "Kannst du mir um 10 Uhr helfen?", "Danach gibt es Pizza für alle!", "Liebe Grüße"],
      sampleDe: "Hallo Leon,\nich ziehe am Samstag um und brauche Hilfe. Kannst du mir um 10 Uhr mit den Möbeln helfen? Danach gibt es Pizza für alle!\nLiebe Grüße\nCem",
      sampleTr: "Merhaba Leon, cumartesi taşınıyorum ve yardıma ihtiyacım var. Saat 10'da mobilyalarda bana yardım eder misin? Sonrasında herkese pizza var! Sevgiler, Cem" },
    { ...SMS, id: "w_a2_cinema_sms", title: "Sinema Planını İptal (SMS)",
      promptDe: "Sie wollten heute mit Ihrer Freundin Mia ins Kino gehen, aber Sie können nicht. Schreiben Sie eine SMS:\n• Entschuldigen Sie sich.\n• Schreiben Sie, warum Sie nicht können.\n• Schlagen Sie einen neuen Termin vor.",
      promptTr: "Bugün Mia ile sinemaya gidecektin ama gidemiyorsun. SMS yaz: özür dile, neden gidemediğini yaz, yeni bir tarih öner.",
      aiTask: "Goethe A2 Schreiben Teil 1: SMS: Kino absagen, Entschuldigung, Grund, neuer Termin (informell, 20–30 Wörter).",
      points: [
        { label: "Özür dileme", regex: /entschuldig|leid|sorry|leider/i },
        { label: "Neden", regex: /weil|denn|muss|krank|arbeit|kopfschmerz|chef|kind|besuch/i },
        { label: "Yeni tarih önerisi", regex: /montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|morgen|wochenende|nächste woche/i }
      ],
      redemittel: ["Hallo Mia,", "es tut mir leid, ich kann heute nicht ins Kino gehen.", "Ich muss länger arbeiten.", "Hast du am Freitag Zeit?", "Bis bald!"],
      sampleDe: "Hallo Mia,\nes tut mir leid, ich kann heute nicht ins Kino gehen, weil ich länger arbeiten muss. Hast du vielleicht am Freitag Zeit?\nBis bald\nBuse",
      sampleTr: "Merhaba Mia, üzgünüm, bugün sinemaya gidemiyorum çünkü daha uzun çalışmam gerekiyor. Belki cuma günü vaktin var mı? Görüşürüz, Buse" },
    { ...SMS, id: "w_a2_sport_sms", title: "Birlikte Spor (SMS)",
      promptDe: "Sie möchten mehr Sport machen. Schreiben Sie eine SMS an Ihren Freund Nico:\n• Schreiben Sie, warum Sie Sport machen möchten.\n• Fragen Sie, ob er mitmacht.\n• Schlagen Sie Ort und Zeit vor.",
      promptTr: "Daha çok spor yapmak istiyorsun. Nico'ya SMS yaz: neden spor yapmak istediğini yaz, katılıp katılmayacağını sor, yer ve saat öner.",
      aiTask: "Goethe A2 Schreiben Teil 1: SMS: gemeinsam Sport, Grund, Frage, Ort und Zeit (informell, 20–30 Wörter).",
      points: [
        { label: "Neden spor", regex: /weil|denn|gesund|fit|sitze|abnehmen|stress|bewegen/i },
        { label: "Katılır mı sorusu", regex: /(kommst|machst|willst|hast|möchtest|kannst) du|lust|mitmach|mitkomm/i },
        { label: "Yer ve zaman", regex: /(park|see|studio|schwimmbad|halle|wald|bei mir).*(uhr|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|morgen)|(uhr|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|morgen).*(park|see|studio|schwimmbad|halle|wald|bei mir)/i }
      ],
      redemittel: ["Hi Nico,", "ich möchte mehr Sport machen, weil ich viel sitze.", "Hast du Lust mitzumachen?", "Wir können am Samstag um 9 Uhr im Park laufen."],
      sampleDe: "Hi Nico,\nich möchte mehr Sport machen, weil ich im Büro so viel sitze. Kommst du mit? Wir können am Samstag um 9 Uhr im Park laufen.\nLiebe Grüße\nArda",
      sampleTr: "Selam Nico, daha çok spor yapmak istiyorum çünkü ofiste çok oturuyorum. Geliyor musun? Cumartesi saat 9'da parkta koşabiliriz. Sevgiler, Arda" },

    { ...MAIL, id: "w_a2_teacher", title: "Kurs Kutlaması (Öğretmene)",
      promptDe: "Ihre Kursleiterin, Frau Winkler, lädt den Kurs zu einem Fest ein. Schreiben Sie ihr eine E-Mail:\n• Bedanken Sie sich und sagen Sie, dass Sie kommen.\n• Fragen Sie, ob Sie jemanden mitbringen dürfen.\n• Fragen Sie nach dem Weg.",
      promptTr: "Kurs öğretmenin Bayan Winkler kursu bir kutlamaya davet ediyor. Teşekkür edip geleceğini yaz, birini getirip getiremeyeceğini ve yolu sor.",
      aiTask: "Goethe A2 Schreiben Teil 2: E-Mail an Kursleiterin: Dank und Zusage, Frage nach Begleitung, Frage nach dem Weg (formell, 30–40 Wörter).",
      points: [
        { label: "Teşekkür ve geleceğin", regex: /(dank|einladung).*(komme|gern|freue)|(komme|gern|freue).*(dank|einladung)/i },
        { label: "Birini getirme sorusu", regex: /mitbring|mitkomm|mein(e|en)? (frau|mann|freund|freundin|kind|tochter|sohn|bruder|schwester)/i },
        { label: "Yolu sorma", regex: /wie komme|weg|adresse|bus|bahn|haltestelle|wo (ist|findet)/i }
      ],
      redemittel: ["Sehr geehrte Frau Winkler,", "vielen Dank für die Einladung. Ich komme sehr gern.", "Darf ich meine Frau mitbringen?", "Wie komme ich am besten zu Ihnen?", "Mit freundlichen Grüßen"],
      sampleDe: "Sehr geehrte Frau Winkler,\n\nvielen Dank für die Einladung! Ich komme sehr gern. Darf ich auch meine Frau mitbringen? Sie möchte den Kurs kennenlernen. Wie komme ich vom Bahnhof am besten zu Ihnen?\n\nMit freundlichen Grüßen\nKaan Er",
      sampleTr: "Sayın Bayan Winkler, davet için çok teşekkürler! Seve seve gelirim. Eşimi de getirebilir miyim? Kursu tanımak istiyor. Gardan size en iyi nasıl gelirim? Saygılarımla, Kaan Er" },
    { ...MAIL, id: "w_a2_boss", title: "İzin İsteme (Şefe)",
      promptDe: "Sie brauchen nächste Woche einen freien Tag. Schreiben Sie an Ihren Chef, Herrn Vogel:\n• Schreiben Sie, wann Sie frei brauchen.\n• Erklären Sie den Grund.\n• Machen Sie einen Vorschlag, wann Sie dafür mehr arbeiten können.",
      promptTr: "Gelecek hafta bir gün izne ihtiyacın var. Şefin Bay Vogel'a yaz: ne zaman izin istediğini, nedenini yaz ve bunun karşılığında ne zaman daha çok çalışabileceğini öner.",
      aiTask: "Goethe A2 Schreiben Teil 2: E-Mail an Chef: freier Tag, Grund, Vorschlag für Ersatzarbeit (formell, 30–40 Wörter).",
      points: [
        { label: "İzin günü", regex: /(montag|dienstag|mittwoch|donnerstag|freitag|\d+\.).*(frei|urlaub|nicht)|(frei|urlaub|nicht).*(montag|dienstag|mittwoch|donnerstag|freitag|\d+\.)/i },
        { label: "Neden", regex: /weil|denn|termin|amt|arzt|hochzeit|umzug|kind|mutter|prüfung|besuch/i },
        { label: "Telafi önerisi", regex: /samstag|länger|mehr arbeiten|dafür|abend|nächste woche|übernächste|stunden/i }
      ],
      redemittel: ["Sehr geehrter Herr Vogel,", "ich brauche am Donnerstag einen freien Tag.", "Ich habe einen Termin beim Amt.", "Dafür kann ich am Samstag arbeiten.", "Mit freundlichen Grüßen"],
      sampleDe: "Sehr geehrter Herr Vogel,\n\nich möchte am nächsten Donnerstag gern freinehmen, weil meine Schwester heiratet. Dafür kann ich am Samstag arbeiten oder am Mittwoch länger bleiben. Ist das für Sie in Ordnung?\n\nMit freundlichen Grüßen\nGizem Tan",
      sampleTr: "Sayın Bay Vogel, önümüzdeki perşembe izin almak istiyorum çünkü kız kardeşim evleniyor. Bunun için cumartesi çalışabilir veya çarşamba daha uzun kalabilirim. Sizin için uygun mu? Saygılarımla, Gizem Tan" },
    { ...MAIL, id: "w_a2_landlord", title: "Bozuk Isıtıcı (Ev Sahibine)",
      promptDe: "In Ihrer Wohnung funktioniert die Heizung nicht. Schreiben Sie an Ihre Vermieterin, Frau Ziegler:\n• Beschreiben Sie das Problem.\n• Bitten Sie um eine Reparatur.\n• Schreiben Sie, wann Sie zu Hause sind.",
      promptTr: "Evinde ısıtıcı çalışmıyor. Ev sahibin Bayan Ziegler'e yaz: sorunu anlat, tamir iste, ne zaman evde olduğunu yaz.",
      aiTask: "Goethe A2 Schreiben Teil 2: E-Mail an Vermieterin: Heizung kaputt, Bitte um Reparatur, Zeiten (formell, 30–40 Wörter).",
      points: [
        { label: "Sorun (ısıtıcı bozuk)", regex: /heizung|kalt|funktioniert nicht|kaputt/i },
        { label: "Tamir ricası", regex: /reparier|techniker|handwerker|schicken|vorbei/i },
        { label: "Evde olduğun zaman", regex: /(zu hause|da\b).*|(ab|nach|bis|um) \d+ uhr/i }
      ],
      redemittel: ["Sehr geehrte Frau Ziegler,", "seit gestern funktioniert meine Heizung nicht.", "Könnten Sie bitte einen Techniker schicken?", "Ich bin jeden Tag ab 16 Uhr zu Hause.", "Mit freundlichen Grüßen"],
      sampleDe: "Sehr geehrte Frau Ziegler,\n\nseit gestern funktioniert die Heizung in meiner Wohnung nicht und es ist sehr kalt. Könnten Sie bitte schnell einen Techniker schicken? Ich bin jeden Tag ab 16 Uhr zu Hause.\n\nMit freundlichen Grüßen\nBora Uslu",
      sampleTr: "Sayın Bayan Ziegler, dünden beri dairemde ısıtıcı çalışmıyor ve çok soğuk. Lütfen hızlıca bir teknisyen gönderebilir misiniz? Her gün saat 16'dan itibaren evdeyim. Saygılarımla, Bora Uslu" }
  );
})();

// Konuşma kartları. type: intro | word (kelime kartı) | request (rica) | topic (monolog) | plan (takvim)
window.SPEAK_CARDS = [
  { id: "s_a1_1", level: "A1", teil: 1, type: "intro", title: "Kendini tanıt", cards: [
    { k: "Name? · Alter? · Land? · Wohnort? · Sprachen? · Beruf? · Hobby?", task: "Bu yedi bilgiyle kendini tanıt. Hedef: 30–45 saniye.",
      a: ["Guten Tag! Ich heiße Defne Acar.", "Ich bin 27 Jahre alt.", "Ich komme aus der Türkei, aus Bursa.", "Jetzt wohne ich in Dortmund.", "Ich spreche Türkisch, Englisch und ein bisschen Deutsch.", "Ich bin Krankenschwester von Beruf.", "In meiner Freizeit koche ich gern und gehe spazieren."] },
    { k: "Buchstabieren Sie bitte Ihren Familiennamen.", task: "Soyadını Alman alfabesiyle harfle.",
      a: ["Mein Familienname ist Acar.", "Ich buchstabiere: A – C – A – R."] },
    { k: "Wie ist Ihre Telefonnummer?", task: "Numaranı tek tek rakamlarla veya ikişer ikişer söyle.",
      a: ["Meine Telefonnummer ist null eins sieben sechs, zweiundzwanzig, fünfunddreißig, einundachtzig."] }
  ]},
  { id: "s_a1_2a", level: "A1", teil: 2, type: "word", title: "Essen und Trinken", cards: [
    { k: "Frühstück", q: "Was essen Sie zum Frühstück?", a: "Ich esse Brot mit Käse und trinke Tee." },
    { k: "Lieblingsessen", q: "Was ist Ihr Lieblingsessen?", a: "Mein Lieblingsessen ist Pizza." },
    { k: "Sonntag", q: "Was kochen Sie am Sonntag?", a: "Am Sonntag koche ich oft Suppe und Reis." },
    { k: "Fleisch", q: "Essen Sie gern Fleisch?", a: "Nein, ich esse kein Fleisch. Ich esse lieber Gemüse." },
    { k: "Bier", q: "Trinken Sie gern Bier?", a: "Nein, ich trinke keinen Alkohol." },
    { k: "Obst", q: "Wo kaufen Sie Obst?", a: "Ich kaufe Obst auf dem Markt." }
  ]},
  { id: "s_a1_2b", level: "A1", teil: 2, type: "word", title: "Wohnen", cards: [
    { k: "Zimmer", q: "Wie viele Zimmer hat Ihre Wohnung?", a: "Meine Wohnung hat drei Zimmer." },
    { k: "Garten", q: "Haben Sie einen Garten?", a: "Nein, aber ich habe einen kleinen Balkon." },
    { k: "Straße", q: "In welcher Straße wohnen Sie?", a: "Ich wohne in der Schillerstraße." },
    { k: "Miete", q: "Wie hoch ist Ihre Miete?", a: "Ich bezahle 650 Euro im Monat." },
    { k: "Nachbar", q: "Wie heißt Ihr Nachbar?", a: "Mein Nachbar heißt Herr Kunze. Er ist sehr nett." },
    { k: "Küche", q: "Ist Ihre Küche groß?", a: "Nein, meine Küche ist klein, aber schön." }
  ]},
  { id: "s_a1_2c", level: "A1", teil: 2, type: "word", title: "Einkaufen", cards: [
    { k: "Supermarkt", q: "Wann gehen Sie in den Supermarkt?", a: "Ich gehe am Samstag in den Supermarkt." },
    { k: "Schuhe", q: "Wo kaufen Sie Schuhe?", a: "Ich kaufe Schuhe im Internet." },
    { k: "teuer", q: "Was finden Sie in Deutschland teuer?", a: "Ich finde die Mieten sehr teuer." },
    { k: "Brot", q: "Was kostet ein Brot bei Ihnen?", a: "Ein Brot kostet ungefähr drei Euro." },
    { k: "Kreditkarte", q: "Bezahlen Sie mit Kreditkarte?", a: "Ja, ich bezahle fast immer mit Karte." },
    { k: "Geschenk", q: "Für wen kaufen Sie ein Geschenk?", a: "Ich kaufe ein Geschenk für meine Mutter." }
  ]},
  { id: "s_a1_2d", level: "A1", teil: 2, type: "word", title: "Freizeit und Wochenende", cards: [
    { k: "Freunde", q: "Wann treffen Sie Ihre Freunde?", a: "Ich treffe meine Freunde am Freitagabend." },
    { k: "Sport", q: "Welchen Sport machen Sie?", a: "Ich spiele einmal in der Woche Fußball." },
    { k: "Musik", q: "Welche Musik hören Sie gern?", a: "Ich höre gern Popmusik." },
    { k: "Fernsehen", q: "Sehen Sie viel fern?", a: "Nein, ich sehe nur am Abend eine Stunde fern." },
    { k: "Buch", q: "Lesen Sie gern Bücher?", a: "Ja, ich lese jeden Abend im Bett." },
    { k: "Sonntag", q: "Was machen Sie am Sonntag?", a: "Am Sonntag schlafe ich lange und besuche meine Eltern." }
  ]},
  { id: "s_a1_2e", level: "A1", teil: 2, type: "word", title: "Familie und Arbeit", cards: [
    { k: "Kinder", q: "Haben Sie Kinder?", a: "Ja, ich habe einen Sohn. Er ist fünf Jahre alt." },
    { k: "Geschwister", q: "Wie viele Geschwister haben Sie?", a: "Ich habe zwei Schwestern und einen Bruder." },
    { k: "Eltern", q: "Wo wohnen Ihre Eltern?", a: "Meine Eltern wohnen in Antalya." },
    { k: "Arbeitszeit", q: "Wie lange arbeiten Sie am Tag?", a: "Ich arbeite acht Stunden am Tag." },
    { k: "Kollegen", q: "Sind Ihre Kollegen nett?", a: "Ja, meine Kollegen sind sehr nett." },
    { k: "Urlaub", q: "Wann haben Sie Urlaub?", a: "Ich habe im August zwei Wochen Urlaub." }
  ]},
  { id: "s_a1_3", level: "A1", teil: 3, type: "request", title: "Rica et ve yanıtla", cards: [
    { k: "🖊️ Kugelschreiber", q: "Kann ich bitte Ihren Kugelschreiber haben?", a: "Ja, natürlich. Hier, bitte." },
    { k: "🪟 Fenster", q: "Können Sie bitte das Fenster öffnen?", a: "Ja, gern. Mir ist auch warm." },
    { k: "💧 Glas Wasser", q: "Kann ich bitte ein Glas Wasser haben?", a: "Ja, einen Moment, bitte." },
    { k: "🚭 Rauchen verboten", q: "Bitte rauchen Sie hier nicht!", a: "Oh, Entschuldigung! Ich gehe nach draußen." },
    { k: "💡 Licht", q: "Machen Sie bitte das Licht an.", a: "Ja, sofort." },
    { k: "📖 Wörterbuch", q: "Kann ich bitte kurz Ihr Wörterbuch haben?", a: "Tut mir leid, ich brauche es gerade selbst." },
    { k: "🔊 Musik", q: "Können Sie die Musik bitte leiser machen?", a: "Ja, Entschuldigung. Ist es so gut?" },
    { k: "📱 Handy", q: "Kann ich bitte mal mit Ihrem Handy telefonieren?", a: "Ja, aber bitte nur kurz." },
    { k: "🚕 Taxi", q: "Können Sie mir bitte ein Taxi rufen?", a: "Ja, gern. Wohin möchten Sie fahren?" },
    { k: "🕐 Uhrzeit", q: "Können Sie mir bitte sagen, wie spät es ist?", a: "Es ist Viertel nach drei." },
    { k: "🧾 Rechnung", q: "Bringen Sie mir bitte die Rechnung.", a: "Ja, sofort. Zahlen Sie bar oder mit Karte?" },
    { k: "🪑 Stuhl", q: "Ist dieser Stuhl noch frei?", a: "Nein, tut mir leid. Hier sitzt meine Frau." }
  ]},
  { id: "s_a2_1", level: "A2", teil: 1, type: "word", title: "Tanışma soruları", cards: [
    { k: "Geburtstag?", q: "Wann haben Sie Geburtstag und wie feiern Sie?", a: "Ich habe am 5. Mai Geburtstag. Meistens feiere ich mit meiner Familie zu Hause." },
    { k: "Wohnort?", q: "Wo wohnen Sie und gefällt es Ihnen dort?", a: "Ich wohne in Essen. Es gefällt mir, weil es viele Parks gibt." },
    { k: "Beruf?", q: "Was machen Sie beruflich?", a: "Ich arbeite als Verkäuferin in einer Bäckerei. Die Arbeit macht mir Spaß, aber ich muss früh aufstehen." },
    { k: "Hobby?", q: "Was machen Sie gern in Ihrer Freizeit?", a: "Ich fahre gern Rad. Am Wochenende mache ich oft Touren mit Freunden." },
    { k: "Familie?", q: "Erzählen Sie: Wie groß ist Ihre Familie?", a: "Ich bin verheiratet und habe zwei Kinder. Meine Geschwister leben in der Türkei." },
    { k: "Deutsch lernen?", q: "Warum lernen Sie Deutsch?", a: "Ich lerne Deutsch, weil ich hier eine Ausbildung machen möchte." },
    { k: "Lieblingsessen?", q: "Was essen Sie am liebsten?", a: "Am liebsten esse ich Manti. Das hat meine Oma immer gekocht." },
    { k: "Urlaub?", q: "Wohin fahren Sie gern in den Urlaub?", a: "Ich fahre gern ans Meer. Letztes Jahr war ich in Griechenland." },
    { k: "Schule?", q: "Welches Fach hatten Sie in der Schule am liebsten?", a: "Mein Lieblingsfach war Mathematik, aber Geschichte fand ich langweilig." },
    { k: "Wochenende?", q: "Was haben Sie am letzten Wochenende gemacht?", a: "Am Samstag habe ich eingekauft und am Sonntag bin ich spazieren gegangen." },
    { k: "Verkehrsmittel?", q: "Wie kommen Sie zur Arbeit oder zum Kurs?", a: "Ich fahre mit der Straßenbahn. Es dauert ungefähr zwanzig Minuten." },
    { k: "Freunde?", q: "Wie oft treffen Sie Ihre Freunde?", a: "Ich treffe sie einmal pro Woche. Wir gehen oft zusammen ins Café." }
  ]},
  { id: "s_a2_2", level: "A2", teil: 2, type: "topic", title: "Hayatından bahset", cards: [
    { k: "Was machen Sie mit Ihrem Geld?", cues: ["Wohnung?", "Kleidung?", "Reisen?", "Sparen?"],
      a: ["Das meiste Geld brauche ich für die Wohnung. Die Miete ist leider sehr hoch.", "Für Kleidung gebe ich nicht viel aus. Ich kaufe gern im Angebot.", "Aber ich reise gern. Einmal im Jahr fliege ich in die Türkei und besuche meine Familie.", "Jeden Monat spare ich 100 Euro, weil ich den Führerschein machen möchte."],
      f: [["Wofür möchten Sie gern mehr Geld ausgeben?", "Ich möchte gern öfter reisen, zum Beispiel nach Italien."]] },
    { k: "Wie sieht Ihr Tag aus?", cues: ["Morgen?", "Arbeit / Kurs?", "Essen?", "Abend?"],
      a: ["Ich stehe um halb sieben auf. Zuerst dusche ich, dann trinke ich einen Kaffee.", "Von acht bis zwölf Uhr habe ich Deutschkurs. Danach arbeite ich in einem Restaurant.", "Mittags esse ich nur ein Brot. Warm esse ich erst am Abend.", "Abends lerne ich noch eine Stunde und sehe manchmal eine Serie."],
      f: [["Welche Tageszeit mögen Sie am liebsten?", "Ich mag den Abend, weil ich dann Zeit für mich habe."]] },
    { k: "Wie wohnen Sie?", cues: ["Haus / Wohnung?", "Zimmer?", "Nachbarn?", "Umgebung?"],
      a: ["Ich wohne mit meinem Mann in einer Wohnung im dritten Stock.", "Wir haben zwei Zimmer, eine Küche und einen Balkon. Am liebsten sitze ich auf dem Balkon.", "Die Nachbarn sind freundlich. Manchmal trinken wir zusammen Tee.", "In der Nähe gibt es einen Supermarkt und einen Park. Leider ist die Straße laut."],
      f: [["Was möchten Sie an Ihrer Wohnung ändern?", "Ich hätte gern ein Zimmer mehr, weil wir oft Besuch bekommen."]] },
    { k: "Was machen Sie im Urlaub?", cues: ["Wohin?", "Mit wem?", "Aktivitäten?", "Letzter Urlaub?"],
      a: ["Im Urlaub fahre ich am liebsten ans Meer.", "Meistens fahre ich mit meiner Familie, aber manchmal auch mit Freunden.", "Ich schwimme gern, gehe spazieren und probiere neues Essen.", "Letzten Sommer waren wir eine Woche in Kroatien. Das Wetter war herrlich und wir haben viele Fotos gemacht."],
      f: [["Fahren Sie lieber in die Berge oder ans Meer?", "Lieber ans Meer, weil ich gern schwimme."]] },
    { k: "Wie bleiben Sie gesund?", cues: ["Sport?", "Essen?", "Schlaf?", "Arzt?"],
      a: ["Ich mache zweimal pro Woche Sport. Dienstags gehe ich schwimmen.", "Ich esse viel Obst und Gemüse, aber ich mag auch Schokolade.", "Ich schlafe ungefähr sieben Stunden. Wenn ich wenig schlafe, habe ich Kopfschmerzen.", "Zum Arzt gehe ich nur selten, zum Glück bin ich fast nie krank."],
      f: [["Was ist für Sie wichtiger: Sport oder gutes Essen?", "Ich finde beides wichtig, aber gutes Essen macht mir mehr Spaß."]] },
    { k: "Wie benutzen Sie Ihr Handy?", cues: ["Wie oft?", "Wofür?", "Apps?", "Ohne Handy?"],
      a: ["Ich benutze mein Handy jeden Tag, bestimmt drei Stunden.", "Ich schreibe Nachrichten und telefoniere mit meiner Familie in der Türkei.", "Am wichtigsten sind für mich die Karten-App und mein Wörterbuch.", "Ein Tag ohne Handy ist schwierig, aber im Urlaub mache ich es manchmal aus."],
      f: [["Ab welchem Alter sollten Kinder ein Handy haben?", "Ich finde, ab zwölf Jahren, weil sie dann allein zur Schule gehen."]] }
  ]},
  { id: "s_a2_3", level: "A2", teil: 3, type: "plan", title: "Birlikte plan yapın", cards: [
    { k: "Geschenk für Pia kaufen (Samstag)", task: "Arkadaşınız Pia için birlikte hediye alacaksınız. İkinizin de boş olduğu saati bulun.",
      me: ["09–11 Uhr: Wohnung putzen", "11–13 Uhr: frei", "13–14 Uhr: Mittagessen mit Oma", "14–16 Uhr: Fußball", "16–18 Uhr: frei"],
      you: ["09–10 Uhr: frei", "10–13 Uhr: arbeiten", "13–15 Uhr: frei", "15–16 Uhr: Friseur", "16–18 Uhr: frei"],
      a: [["Ich", "Wollen wir am Samstag ein Geschenk für Pia kaufen? Hast du um elf Uhr Zeit?"], ["Partner", "Nein, das geht leider nicht. Ich muss bis 13 Uhr arbeiten. Passt es dir um 14 Uhr?"], ["Ich", "Um 14 Uhr spiele ich Fußball. Und wie ist es um vier?"], ["Partner", "Ja, um 16 Uhr habe ich Zeit. Wo treffen wir uns?"], ["Ich", "Ich schlage vor, wir treffen uns vor dem Kaufhaus."], ["Partner", "Gute Idee! Dann bis Samstag um 16 Uhr."]] },
    { k: "Für die Prüfung lernen (Mittwoch)", task: "Sınava birlikte çalışacaksınız. Ortak saati ve yeri kararlaştırın.",
      me: ["08–12 Uhr: Deutschkurs", "12–14 Uhr: frei", "14–15 Uhr: Zahnarzt", "15–17 Uhr: frei", "17–19 Uhr: Kinder abholen, kochen"],
      you: ["08–12 Uhr: Deutschkurs", "12–14 Uhr: Mittagsjob im Café", "14–15 Uhr: frei", "15–16 Uhr: einkaufen", "16–19 Uhr: frei"],
      a: [["Ich", "Wir müssen für die Prüfung lernen. Hast du am Mittwoch nach dem Kurs Zeit?"], ["Partner", "Da arbeite ich im Café, bis 14 Uhr. Danach bin ich frei."], ["Ich", "Um 14 Uhr habe ich einen Termin beim Zahnarzt. Geht es um 15 Uhr?"], ["Partner", "Da will ich einkaufen. Aber ab 16 Uhr passt es mir gut."], ["Ich", "Super, dann lernen wir von 16 bis 17 Uhr. Sollen wir in die Bibliothek gehen?"], ["Partner", "Ja, einverstanden. Ich bringe das Buch mit."]] },
    { k: "Zusammen kochen (Sonntag)", task: "Birlikte yemek yapacaksınız. Saati, yeri ve ne pişireceğinizi kararlaştırın.",
      me: ["10–12 Uhr: ausschlafen, frühstücken", "12–14 Uhr: Eltern besuchen", "14–16 Uhr: frei", "16–17 Uhr: mit Mama telefonieren", "17–20 Uhr: frei"],
      you: ["10–12 Uhr: joggen", "12–14 Uhr: frei", "14–17 Uhr: Kino mit Alex", "17–18 Uhr: Fahrrad reparieren", "18–20 Uhr: frei"],
      a: [["Ich", "Hast du Lust, am Sonntag zusammen zu kochen? Vielleicht um 14 Uhr?"], ["Partner", "Lust habe ich, aber um 14 Uhr gehe ich mit Alex ins Kino. Kannst du um zwölf?"], ["Ich", "Leider nicht, da besuche ich meine Eltern. Am Abend habe ich Zeit, ab 17 Uhr."], ["Partner", "Um fünf muss ich mein Fahrrad reparieren. Sagen wir 18 Uhr?"], ["Ich", "Perfekt! Was wollen wir kochen? Ich schlage Nudeln mit Gemüse vor."], ["Partner", "Lecker. Komm zu mir, ich kaufe die Nudeln und du bringst das Gemüse mit."]] },
    { k: "Einen Ausflug machen (Freitag)", task: "Birlikte küçük bir gezi yapacaksınız. Saati, yeri ve nasıl gideceğinizi kararlaştırın.",
      me: ["08–10 Uhr: Auto zur Werkstatt bringen", "10–12 Uhr: frei", "12–13 Uhr: Online-Meeting", "13–18 Uhr: frei"],
      you: ["08–11 Uhr: arbeiten", "11–13 Uhr: Arzttermin", "13–14 Uhr: Mittagessen mit Kollegen", "14–18 Uhr: frei"],
      a: [["Ich", "Das Wetter ist am Freitag schön. Wollen wir einen Ausflug machen? Ich habe ab zehn Uhr Zeit."], ["Partner", "Am Vormittag muss ich arbeiten und dann zum Arzt. Passt es dir am Nachmittag?"], ["Ich", "Ja, ab 13 Uhr bin ich frei."], ["Partner", "Um 13 Uhr esse ich mit Kollegen. Um 14 Uhr kann ich."], ["Ich", "Gut. Wie wäre es mit dem See? Mein Auto ist in der Werkstatt, wir können mit dem Zug fahren."], ["Partner", "Tolle Idee! Wir treffen uns um 14 Uhr am Bahnhof."]] }
  ]}
];
