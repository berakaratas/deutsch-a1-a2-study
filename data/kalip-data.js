// A1 + A2 sınav kalıpları. Satır: [kalıp, Türkçesi, örnek cümle, örneğin Türkçesi, not (isteğe bağlı)]
window.KALIP_DATA = [
  {
    level: "A1",
    cat: "Tanışma",
    items: [
      ["Wie heißen Sie?", "Adınız ne?", "Guten Tag, wie heißen Sie? — Ich heiße Deniz Kaya.", "İyi günler, adınız ne? — Adım Deniz Kaya."],
      ["Ich heiße …", "Adım …", "Ich heiße Selin und bin neu hier.", "Adım Selin, burada yeniyim."],
      ["Woher kommen Sie?", "Nerelisiniz?", "Woher kommen Sie? — Ich komme aus Ankara.", "Nerelisiniz? — Ankaralıyım."],
      ["Ich komme aus …", "…'dan geliyorum / …'lıyım", "Ich komme aus der Türkei, aber meine Frau kommt aus Polen.", "Ben Türkiye'denim ama eşim Polonyalı.", "Türkiye artikelle kullanılır: aus der Türkei"],
      ["Wo wohnen Sie?", "Nerede oturuyorsunuz?", "Wo wohnen Sie jetzt? — In Stuttgart.", "Şimdi nerede oturuyorsunuz? — Stuttgart'ta."],
      ["Ich wohne in …", "…'da oturuyorum", "Ich wohne in einer kleinen Stadt bei Hamburg.", "Hamburg yakınlarında küçük bir şehirde oturuyorum."],
      ["Wie alt sind Sie?", "Kaç yaşındasınız?", "Wie alt sind Sie? — Ich bin einunddreißig.", "Kaç yaşındasınız? — Otuz bir yaşındayım."],
      ["Was sind Sie von Beruf?", "Mesleğiniz ne?", "Was sind Sie von Beruf? — Ich bin Koch.", "Mesleğiniz ne? — Aşçıyım.", "Meslek söylerken artikel kullanılmaz: Ich bin Koch."],
      ["Ich arbeite als …", "… olarak çalışıyorum", "Ich arbeite als Krankenpfleger in Bonn.", "Bonn'da hemşire olarak çalışıyorum."],
      ["verheiratet · ledig", "evli · bekâr", "Mein Bruder ist ledig, aber ich bin verheiratet.", "Erkek kardeşim bekâr ama ben evliyim."],
      ["Welche Sprachen sprechen Sie?", "Hangi dilleri konuşuyorsunuz?", "Welche Sprachen sprechen Sie? — Türkisch, Englisch und etwas Deutsch.", "Hangi dilleri konuşuyorsunuz? — Türkçe, İngilizce ve biraz Almanca."],
      ["Ich lerne Deutsch.", "Almanca öğreniyorum.", "Ich lerne jeden Abend eine Stunde Deutsch.", "Her akşam bir saat Almanca çalışıyorum."],
      ["Wie ist Ihre Telefonnummer?", "Telefon numaranız ne?", "Wie ist Ihre Telefonnummer? — 0152 77 80 41.", "Telefon numaranız ne? — 0152 77 80 41.", "Dinleme bölümünde sayılara dikkat: 41 = einundvierzig"],
      ["Wie ist Ihre Adresse?", "Adresiniz ne?", "Wie ist Ihre neue Adresse? — Lindenweg 8.", "Yeni adresiniz ne? — Lindenweg 8."]
    ]
  },
  {
    level: "A1",
    cat: "Selamlaşma & Nezaket",
    items: [
      ["Wie geht es Ihnen?", "Nasılsınız?", "Wie geht es Ihnen heute, Herr Wolf?", "Bugün nasılsınız Bay Wolf?", "Samimi hâli: Wie geht es dir?"],
      ["Mir geht es gut.", "İyiyim.", "Mir geht es gut, und dir?", "İyiyim, ya sen?"],
      ["Guten Morgen · Guten Tag · Guten Abend", "günaydın · iyi günler · iyi akşamlar", "Guten Abend, haben Sie noch einen Tisch frei?", "İyi akşamlar, boş masanız var mı?"],
      ["Auf Wiedersehen · Tschüss", "hoşça kalın · görüşürüz", "Tschüss, Leon! Auf Wiedersehen, Frau Braun!", "Görüşürüz Leon! Hoşça kalın Bayan Braun!", "Tschüss samimi, Auf Wiedersehen resmidir"],
      ["Bis später · Bis morgen · Bis bald", "sonra · yarın · yakında görüşürüz", "Ich muss los, bis später!", "Gitmem lazım, sonra görüşürüz!"],
      ["Entschuldigung!", "Affedersiniz! / Pardon!", "Entschuldigung, ist dieser Platz frei?", "Affedersiniz, bu yer boş mu?"],
      ["Es tut mir leid.", "Üzgünüm.", "Es tut mir leid, das war mein Fehler.", "Üzgünüm, bu benim hatamdı."],
      ["Danke schön! — Bitte schön!", "Çok teşekkürler! — Rica ederim!", "Hier ist Ihr Kaffee. — Danke schön! — Bitte schön!", "Buyurun kahveniz. — Çok teşekkürler! — Rica ederim!"],
      ["Kein Problem. · Macht nichts.", "Sorun değil. · Önemli değil.", "Ich habe das Buch vergessen. — Kein Problem.", "Kitabı unuttum. — Sorun değil."],
      ["Gute Besserung!", "Geçmiş olsun!", "Bleib im Bett und gute Besserung!", "Yatakta kal, geçmiş olsun!"],
      ["Herzlichen Glückwunsch!", "Tebrikler!", "Herzlichen Glückwunsch zum neuen Job!", "Yeni işin için tebrikler!"],
      ["Alles Gute zum Geburtstag!", "Doğum günün kutlu olsun!", "Alles Gute zum Geburtstag, Oma!", "Doğum günün kutlu olsun büyükanne!"],
      ["Willkommen!", "Hoş geldiniz!", "Willkommen in unserem Deutschkurs!", "Almanca kursumuza hoş geldiniz!"],
      ["Einen schönen Tag noch!", "İyi günler! (ayrılırken)", "Hier ist Ihre Tasche. Einen schönen Tag noch!", "Buyurun çantanız. İyi günler!"],
      ["Schönes Wochenende!", "İyi hafta sonları!", "Endlich Freitag! Schönes Wochenende!", "Nihayet cuma! İyi hafta sonları!"],
      ["Viel Erfolg! · Viel Glück!", "Başarılar! · Bol şans!", "Viel Glück bei deinem Test heute!", "Bugünkü testinde bol şans!"]
    ]
  },
  {
    level: "A1",
    cat: "Anlamadığında",
    items: [
      ["Wie bitte?", "Efendim? (anlamadım)", "Wie bitte? Es ist hier so laut.", "Efendim? Burası çok gürültülü."],
      ["Ich verstehe (das) nicht.", "(Bunu) anlamıyorum.", "Ich verstehe die Aufgabe nicht.", "Alıştırmayı anlamıyorum."],
      ["Können Sie das bitte wiederholen?", "Tekrar eder misiniz lütfen?", "Können Sie die Nummer bitte wiederholen?", "Numarayı tekrar eder misiniz lütfen?"],
      ["Können Sie bitte langsamer sprechen?", "Daha yavaş konuşur musunuz lütfen?", "Mein Deutsch ist nicht so gut. Können Sie bitte langsamer sprechen?", "Almancam çok iyi değil. Daha yavaş konuşur musunuz lütfen?"],
      ["Was bedeutet …?", "… ne demek?", "Was bedeutet „Feierabend“?", "\"Feierabend\" ne demek?"],
      ["Wie schreibt man das?", "Bu nasıl yazılıyor?", "Wie schreibt man das? Mit einem oder zwei „s“?", "Bu nasıl yazılıyor? Bir \"s\" ile mi, iki \"s\" ile mi?"],
      ["Buchstabieren Sie bitte.", "Harf harf söyleyin lütfen.", "Buchstabieren Sie bitte Ihren Vornamen.", "Adınızı harf harf söyleyin lütfen.", "Sprechen Teil 1'de senden de istenir; adını harflemeyi çalış"],
      ["Können Sie mir helfen?", "Bana yardım eder misiniz?", "Können Sie mir helfen? Ich finde den Ausgang nicht.", "Bana yardım eder misiniz? Çıkışı bulamıyorum."],
      ["Ich habe eine Frage.", "Bir sorum var.", "Ich habe eine Frage zur Hausaufgabe.", "Ödevle ilgili bir sorum var."],
      ["Ich weiß (es) nicht.", "Bilmiyorum.", "Wo ist mein Schlüssel? — Ich weiß es nicht.", "Anahtarım nerede? — Bilmiyorum."]
    ]
  },
  {
    level: "A1",
    cat: "Alışveriş & Restoran",
    items: [
      ["Ich hätte gern …", "… alayım / rica ediyorum", "Ich hätte gern ein Kilo Tomaten.", "Bir kilo domates alayım.", "\"Ich will\" yerine bunu kullan, çok daha kibar"],
      ["Ich möchte …", "… istiyorum", "Ich möchte ein Glas Wasser ohne Gas.", "Bir bardak gazsız su istiyorum."],
      ["Was kostet das?", "Bu ne kadar?", "Was kostet das hier? — Zwölf Euro.", "Bu ne kadar? — On iki euro."],
      ["Das ist (zu) teuer. · billig", "Bu (çok) pahalı. · ucuz", "Die Tasche ist zu teuer, aber der Gürtel ist billig.", "Çanta çok pahalı ama kemer ucuz."],
      ["Ich nehme das.", "Bunu alıyorum.", "Die Hose passt gut. Ich nehme sie.", "Pantolon iyi oldu. Alıyorum.", "İsme göre değişir: den Rock → ihn, die Hose → sie, das Hemd → es"],
      ["Haben Sie …?", "… var mı?", "Haben Sie auch vegetarische Suppen?", "Vejetaryen çorbanız da var mı?"],
      ["Zahlen, bitte!", "Hesap lütfen!", "Entschuldigung, wir möchten bitte zahlen!", "Affedersiniz, hesabı alabilir miyiz?"],
      ["bar oder mit Karte?", "nakit mi kartla mı?", "Kann ich mit Karte zahlen? — Nein, leider nur bar.", "Kartla ödeyebilir miyim? — Hayır, maalesef sadece nakit."],
      ["Die Speisekarte, bitte.", "Menü lütfen.", "Bringen Sie uns die Speisekarte, bitte.", "Bize menüyü getirir misiniz lütfen?"],
      ["Ich esse gern …", "… yemeyi severim", "Ich esse gern Fisch mit Reis.", "Pilavlı balık yemeyi severim."],
      ["Guten Appetit!", "Afiyet olsun!", "Die Suppe ist heiß. Guten Appetit!", "Çorba sıcak. Afiyet olsun!"],
      ["gern · lieber", "severek · tercihen", "Ich höre gern Musik, aber ich lese lieber.", "Müzik dinlemeyi severim ama okumayı tercih ederim."]
    ]
  },
  {
    level: "A1",
    cat: "Yol & Ulaşım",
    items: [
      ["Wo ist …?", "… nerede?", "Wo ist der Eingang?", "Giriş nerede?"],
      ["Wie komme ich zum/zur …?", "…'e nasıl giderim?", "Wie komme ich zur Post?", "Postaneye nasıl giderim?", "der/das → zum, die → zur"],
      ["links · rechts · geradeaus", "sol · sağ · düz", "An der Ampel rechts und dann immer geradeaus.", "Işıklardan sağa, sonra hep düz."],
      ["Ist es weit?", "Uzak mı?", "Ist es weit bis zum Museum? — Ja, nehmen Sie den Bus.", "Müze uzak mı? — Evet, otobüse binin."],
      ["in der Nähe", "yakınlarda", "Mein Büro ist in der Nähe vom Rathaus.", "Ofisim belediyenin yakınında."],
      ["Es gibt …", "… var", "Es gibt hier zwei Supermärkte.", "Burada iki süpermarket var.", "Es gibt + Akkusativ: Es gibt einen Park."],
      ["Ich suche …", "… arıyorum", "Ich suche ein Hotel im Zentrum.", "Merkezde bir otel arıyorum."],
      ["Wann fährt der Bus?", "Otobüs ne zaman kalkıyor?", "Wann fährt der letzte Bus? — Um Mitternacht.", "Son otobüs ne zaman kalkıyor? — Gece yarısı."],
      ["eine Fahrkarte kaufen", "bilet almak", "Wo kann ich eine Fahrkarte kaufen?", "Nereden bilet alabilirim?"],
      ["umsteigen", "aktarma yapmak", "Am Alexanderplatz steigen wir um.", "Alexanderplatz'da aktarma yapıyoruz."],
      ["Der Zug hat Verspätung.", "Tren rötarlı.", "Unser Zug hat leider eine Stunde Verspätung.", "Trenimiz maalesef bir saat rötarlı."]
    ]
  },
  {
    level: "A1",
    cat: "Saat, Gün & Günlük Hayat",
    items: [
      ["Wie spät ist es?", "Saat kaç?", "Wie spät ist es? — Es ist halb acht.", "Saat kaç? — Yedi buçuk.", "Dikkat: halb acht = 7:30, 8:30 değil!"],
      ["Um wie viel Uhr …?", "Saat kaçta …?", "Um wie viel Uhr kommst du nach Hause?", "Eve saat kaçta geliyorsun?"],
      ["von … bis …", "…'den …'e kadar", "Die Bibliothek ist von Montag bis Freitag offen.", "Kütüphane pazartesiden cumaya kadar açık."],
      ["geöffnet · geschlossen", "açık · kapalı", "Die Apotheke ist bis 20 Uhr geöffnet.", "Eczane saat 20'ye kadar açık."],
      ["am Montag · im Januar · um 8 Uhr", "pazartesi günü · ocakta · saat 8'de", "Im Juli fliege ich nach Izmir, am Dienstag um 6 Uhr.", "Temmuzda İzmir'e uçuyorum, salı günü saat 6'da.", "Gün → am, ay → im, saat → um"],
      ["heute · morgen · gestern", "bugün · yarın · dün", "Gestern war Sonntag, heute ist Montag.", "Dün pazardı, bugün pazartesi."],
      ["Wie ist das Wetter?", "Hava nasıl?", "Wie ist das Wetter bei euch? — Es schneit!", "Sizin orada hava nasıl? — Kar yağıyor!"],
      ["Die Sonne scheint. · Es ist kalt.", "Güneş açık. · Hava soğuk.", "Heute scheint die Sonne und es ist nicht kalt.", "Bugün güneş açık ve hava soğuk değil."],
      ["aufstehen", "kalkmak", "Am Wochenende stehe ich spät auf.", "Hafta sonu geç kalkarım.", "Ayrılan fiil: auf cümlenin sonuna gider"],
      ["frühstücken", "kahvaltı yapmak", "Unter der Woche frühstücke ich nicht.", "Hafta içi kahvaltı yapmıyorum."],
      ["einkaufen gehen", "alışverişe gitmek", "Nach der Arbeit gehen wir einkaufen.", "İşten sonra alışverişe gidiyoruz."],
      ["ins Bett gehen", "yatmak", "Die Kinder gehen um acht ins Bett.", "Çocuklar sekizde yatıyor."],
      ["Ich muss arbeiten.", "Çalışmak zorundayım.", "Heute Abend muss ich lange arbeiten.", "Bu akşam uzun süre çalışmak zorundayım."],
      ["Ich bin müde.", "Yorgunum.", "Ich bin müde, ich trinke einen Kaffee.", "Yorgunum, bir kahve içeceğim."],
      ["Ich habe Hunger · Durst.", "Acıktım. · Susadım.", "Ich habe Durst. Gibt es noch Saft?", "Susadım. Hâlâ meyve suyu var mı?"]
    ]
  },
  {
    level: "A1",
    cat: "Randevu, Sağlık & Buluşma",
    items: [
      ["einen Termin machen", "randevu almak", "Guten Tag, ich möchte einen Termin für Mittwoch machen.", "İyi günler, çarşamba için randevu almak istiyorum."],
      ["Der Termin ist am … um …", "Randevu … günü saat …", "Ihr Termin ist am Donnerstag um halb zehn.", "Randevunuz perşembe günü dokuz buçukta."],
      ["Ich habe keine Zeit.", "Vaktim yok.", "Am Vormittag habe ich keine Zeit.", "Öğleden önce vaktim yok."],
      ["Hast du Lust auf …?", "… ister misin?", "Hast du Lust auf ein Eis?", "Dondurma ister misin?"],
      ["Ich bin krank.", "Hastayım.", "Ich bin krank und bleibe heute zu Hause.", "Hastayım, bugün evde kalıyorum."],
      ["Ich habe Kopfschmerzen.", "Başım ağrıyor.", "Seit gestern habe ich Kopfschmerzen.", "Dünden beri başım ağrıyor."],
      ["zum Arzt gehen", "doktora gitmek", "Mein Sohn hat Fieber, wir gehen zum Arzt.", "Oğlumun ateşi var, doktora gidiyoruz."],
      ["Ich kann (leider) nicht kommen.", "(Maalesef) gelemiyorum.", "Ich kann morgen leider nicht zum Unterricht kommen.", "Yarın maalesef derse gelemiyorum.", "Yazma bölümünde en çok işe yarayan cümlelerden"],
      ["Leider …", "Maalesef …", "Leider ist das Restaurant heute zu.", "Maalesef restoran bugün kapalı."],
      ["Darf ich …?", "…ebilir miyim?", "Darf ich kurz telefonieren?", "Kısaca telefon edebilir miyim?"],
      ["Wollen wir …?", "… yapalım mı?", "Wollen wir am Sonntag schwimmen gehen?", "Pazar günü yüzmeye gidelim mi?"],
      ["Das ist eine gute Idee!", "Bu iyi bir fikir!", "Kochen wir zusammen? — Das ist eine gute Idee!", "Birlikte yemek yapalım mı? — Bu iyi bir fikir!"],
      ["vielleicht", "belki", "Vielleicht regnet es morgen.", "Belki yarın yağmur yağar."],
      ["Ich finde … gut · schön.", "Bence … iyi · güzel.", "Ich finde das Bild schön.", "Bence resim güzel."],
      ["Wir treffen uns …", "… buluşuyoruz", "Wir treffen uns am Eingang vom Zoo.", "Hayvanat bahçesinin girişinde buluşuyoruz."],
      ["mitkommen · mitbringen", "birlikte gelmek · yanında getirmek", "Meine Schwester kommt mit und bringt Kekse mit.", "Kız kardeşim de geliyor ve kurabiye getiriyor."]
    ]
  },
  {
    level: "A1",
    cat: "Telefon & E-posta",
    items: [
      ["anrufen", "(telefonla) aramak", "Rufst du mich nach dem Essen an?", "Yemekten sonra beni arar mısın?"],
      ["eine E-Mail schreiben", "e-posta yazmak", "Schreiben Sie uns bitte eine E-Mail.", "Bize lütfen bir e-posta yazın."],
      ["Lieber … · Liebe …", "Sevgili …", "Lieber Jonas, danke für deine Nachricht.", "Sevgili Jonas, mesajın için teşekkürler.", "Erkek → Lieber, kadın → Liebe"],
      ["Viele Grüße", "Selamlar", "Viele Grüße und bis Sonntag, dein Emre", "Selamlar, pazara görüşürüz, Emre", "Samimi e-posta kapanışı"],
      ["Mit freundlichen Grüßen", "Saygılarımla", "Vielen Dank für Ihre Hilfe. Mit freundlichen Grüßen, Zeynep Arslan", "Yardımınız için çok teşekkürler. Saygılarımla, Zeynep Arslan", "Resmi e-posta kapanışı"],
      ["Ich freue mich auf …", "…'i dört gözle bekliyorum", "Ich freue mich auf das Wochenende mit euch.", "Sizinle geçireceğim hafta sonunu dört gözle bekliyorum."]
    ]
  },
  {
    level: "A2",
    cat: "Kendinden & Geçmişinden Bahsetme",
    items: [
      ["Ich bin in … geboren.", "…'de doğdum", "Ich bin in Trabzon geboren und dort zur Schule gegangen.", "Trabzon'da doğdum ve orada okula gittim."],
      ["Ich bin vor … Jahren nach Deutschland gekommen.", "… yıl önce Almanya'ya geldim", "Ich bin vor fünf Jahren mit meiner Familie nach Deutschland gekommen.", "Beş yıl önce ailemle Almanya'ya geldim.", "vor + Dativ: vor fünf Jahren"],
      ["Ich wohne seit … in …", "…'den beri …'da oturuyorum", "Ich wohne seit einem halben Jahr in Leipzig.", "Yarım yıldır Leipzig'de oturuyorum.", "Hâlâ süren durum: seit + şimdiki zaman"],
      ["Als Kind …", "Çocukken …", "Als Kind hatte ich einen Hund.", "Çocukken bir köpeğim vardı."],
      ["Ich habe … gelernt · studiert.", "… öğrendim · okudum", "Ich habe Mechaniker gelernt, meine Schwester hat Medizin studiert.", "Ben tamircilik öğrendim, kız kardeşim tıp okudu.", "studieren üniversite içindir; meslek eğitimi → lernen"],
      ["Ich interessiere mich für …", "…'e ilgi duyuyorum", "Ich interessiere mich für alte Autos.", "Eski arabalara ilgi duyuyorum."],
      ["In meiner Freizeit …", "Boş zamanımda …", "In meiner Freizeit spiele ich Gitarre.", "Boş zamanımda gitar çalarım."],
      ["am liebsten", "en çok (severek)", "Am liebsten frühstücke ich auf dem Balkon.", "En çok balkonda kahvaltı yapmayı severim.", "gern → lieber → am liebsten"],
      ["Ich kann (nicht so) gut …", "(pek) iyi … yapabilirim / yapamam", "Ich kann gut zeichnen, aber nicht so gut singen.", "İyi çizerim ama pek iyi şarkı söyleyemem."],
      ["früher … · jetzt …", "eskiden … · şimdi …", "Früher bin ich Bus gefahren, jetzt fahre ich Rad.", "Eskiden otobüsle giderdim, şimdi bisiklete biniyorum."]
    ]
  },
  {
    level: "A2",
    cat: "Geçmişi Anlatma",
    items: [
      ["Ich habe … gemacht.", "… yaptım (Perfekt)", "Gestern habe ich einen Kuchen gebacken.", "Dün bir kek yaptım.", "Çoğu fiil haben ile; Partizip cümlenin sonunda"],
      ["Ich bin … gefahren · gegangen.", "… gittim (sein ile Perfekt)", "Wir sind mit dem Schiff nach Schweden gefahren.", "Gemiyle İsveç'e gittik.", "Yer değiştirme fiilleri → sein"],
      ["Es war …", "…'ydı", "Das Konzert war laut, aber toll.", "Konser gürültülüydü ama harikaydı."],
      ["Es hat (viel) Spaß gemacht.", "(Çok) eğlenceliydi.", "Der Ausflug hat allen viel Spaß gemacht.", "Gezi herkes için çok eğlenceliydi."],
      ["zum ersten Mal", "ilk kez", "Letzten Winter bin ich zum ersten Mal Ski gefahren.", "Geçen kış ilk kez kayak yaptım."],
      ["letzte Woche · letztes Jahr", "geçen hafta · geçen yıl", "Letztes Jahr haben wir geheiratet.", "Geçen yıl evlendik."],
      ["Zuerst … dann … danach …", "önce … sonra … ardından …", "Zuerst dusche ich, dann frühstücke ich, danach fahre ich los.", "Önce duş alırım, sonra kahvaltı yaparım, ardından yola çıkarım.", "Bu kelimelerden sonra hemen fiil gelir"]
    ]
  },
  {
    level: "A2",
    cat: "Bağlaçlar & Görüş",
    items: [
      ["weil", "çünkü (fiil sona)", "Ich nehme den Aufzug, weil mein Koffer schwer ist.", "Asansöre biniyorum çünkü bavulum ağır."],
      ["denn", "çünkü (sıra değişmez)", "Wir gehen nicht raus, denn es ist zu heiß.", "Dışarı çıkmıyoruz çünkü hava çok sıcak."],
      ["deshalb", "bu yüzden", "Mein Auto ist kaputt, deshalb komme ich zu Fuß.", "Arabam bozuk, bu yüzden yürüyerek geliyorum.", "deshalb'dan hemen sonra fiil gelir"],
      ["Ich finde, dass …", "Bence …", "Ich finde, dass die Stadt zu laut ist.", "Bence şehir çok gürültülü.", "dass → fiil sona"],
      ["Wenn …, (dann) …", "… olunca / eğer …", "Wenn das Wetter schön ist, grillen wir im Garten.", "Hava güzel olursa bahçede mangal yaparız."],
      ["Ich glaube, …", "Sanırım …", "Ich glaube, der Laden macht gleich zu.", "Sanırım dükkân birazdan kapanıyor."],
      ["Ich bin sicher, dass …", "Eminim ki …", "Ich bin sicher, dass er pünktlich kommt.", "Vaktinde geleceğinden eminim."],
      ["Das stimmt (nicht).", "Bu doğru (değil).", "Berlin ist kleiner als Köln? Das stimmt nicht.", "Berlin Köln'den küçük mü? Bu doğru değil."],
      ["Du hast recht.", "Haklısın.", "Du hast recht, der andere Weg ist kürzer.", "Haklısın, öbür yol daha kısa."],
      ["Es ist mir wichtig, …", "… benim için önemli", "Es ist mir wichtig, gesund zu essen.", "Sağlıklı beslenmek benim için önemli."],
      ["Wie findest du …?", "…'i nasıl buluyorsun?", "Wie findest du unseren neuen Lehrer?", "Yeni öğretmenimizi nasıl buluyorsun?"],
      ["Das ist mir egal.", "Benim için fark etmez.", "Fenster oder Gang? — Das ist mir egal.", "Pencere mi koridor mu? — Benim için fark etmez."],
      ["Ich bin einverstanden.", "Kabul ediyorum.", "Wir teilen die Kosten? Ich bin einverstanden.", "Masrafı paylaşıyor muyuz? Kabul."],
      ["Keine Ahnung!", "Hiçbir fikrim yok!", "Wem gehört das Fahrrad? — Keine Ahnung!", "Bu bisiklet kimin? — Hiçbir fikrim yok!", "Günlük dil; sınav görevlisine \"Das weiß ich leider nicht\" de"]
    ]
  },
  {
    level: "A2",
    cat: "Karşılaştırma",
    items: [
      ["größer · besser als", "…'dan daha büyük · iyi", "Mein neuer Computer ist besser als der alte.", "Yeni bilgisayarım eskisinden daha iyi."],
      ["genauso … wie", "… kadar …", "Mein Bruder ist genauso groß wie ich.", "Erkek kardeşim benim kadar uzun.", "Eşitlikte wie, farkta als"],
      ["am besten · am schönsten", "en iyi · en güzel", "Im Frühling ist der Park am schönsten.", "Park en güzel ilkbaharda olur."],
      ["Mir gefällt … (besser).", "… (daha çok) hoşuma gidiyor", "Mir gefällt das Zimmer mit Balkon besser.", "Balkonlu oda daha çok hoşuma gidiyor."]
    ]
  },
  {
    level: "A2",
    cat: "Davet & Randevu",
    items: [
      ["Ich möchte dich zu … einladen.", "Seni …'e davet etmek istiyorum", "Ich möchte dich zum Abendessen einladen.", "Seni akşam yemeğine davet etmek istiyorum.", "Davet e-postasının ana cümlesi"],
      ["Kommst du zu …?", "…'e geliyor musun?", "Kommst du nächste Woche zu unserem Sommerfest?", "Gelecek hafta yaz şenliğimize geliyor musun?"],
      ["die Einladung", "davet", "Deine Einladung ist gestern angekommen.", "Davetin dün ulaştı."],
      ["Hast du am … Zeit?", "… günü vaktin var mı?", "Hast du am Mittwoch nach der Arbeit Zeit?", "Çarşamba günü işten sonra vaktin var mı?"],
      ["Passt es dir am …?", "… sana uyar mı?", "Passt es dir am Dienstag besser?", "Salı sana daha mı uygun?"],
      ["Leider kann ich nicht kommen, weil …", "Maalesef gelemiyorum çünkü …", "Leider kann ich nicht kommen, weil meine Eltern zu Besuch sind.", "Maalesef gelemiyorum çünkü annemler ziyarete geldi.", "Davet reddetme e-postasının ana cümlesi"],
      ["einen Termin verschieben", "randevuyu ertelemek", "Ich muss unseren Termin leider verschieben.", "Randevumuzu maalesef ertelemem gerekiyor."],
      ["Ich schlage vor, …", "Şunu öneriyorum: …", "Ich schlage vor, wir fahren mit einem Auto.", "Tek arabayla gitmemizi öneriyorum.", "Sprechen Teil 3'te plan yaparken kullan"],
      ["Treffen wir uns um …?", "Saat …'de buluşalım mı?", "Treffen wir uns um halb sieben an der Haltestelle?", "Altı buçukta durakta buluşalım mı?"],
      ["abholen", "gelip almak", "Kannst du mich vom Flughafen abholen?", "Beni havaalanından alabilir misin?"],
      ["mitbringen", "yanında getirmek", "Ich bringe Getränke und Brot mit.", "Ben içecek ve ekmek getiriyorum."],
      ["Ich freue mich auf deinen Besuch.", "Ziyaretini dört gözle bekliyorum.", "Das Gästezimmer ist fertig, ich freue mich auf deinen Besuch!", "Misafir odası hazır, ziyaretini dört gözle bekliyorum!"]
    ]
  },
  {
    level: "A2",
    cat: "Ev & İş",
    items: [
      ["umziehen", "taşınmak", "Im Herbst ziehen wir nach Dresden um.", "Sonbaharda Dresden'e taşınıyoruz."],
      ["Die Wohnung hat … Zimmer.", "Ev … odalı.", "Die Wohnung hat zwei Zimmer und eine große Küche.", "Ev iki odalı ve büyük bir mutfağı var."],
      ["im Erdgeschoss · im ersten Stock", "zemin katta · birinci katta", "Im Erdgeschoss ist eine Bäckerei, wir wohnen im ersten Stock.", "Zemin katta fırın var, biz birinci katta oturuyoruz."],
      ["die Miete", "kira", "Wie hoch ist die Miete mit Heizung?", "Isınma dahil kira ne kadar?"],
      ["Die Wohnung liegt zentral · ruhig.", "Ev merkezi · sakin bir yerde.", "Die Wohnung liegt ruhig, aber weit vom Zentrum.", "Ev sakin bir yerde ama merkeze uzak."],
      ["Ich arbeite bei …", "…'de çalışıyorum", "Ich arbeite bei der Post.", "Postanede çalışıyorum.", "Firma/kurum adıyla bei + Dativ"],
      ["eine Stelle finden", "iş bulmak", "Es ist nicht leicht, eine gute Stelle zu finden.", "İyi bir iş bulmak kolay değil."],
      ["in Teilzeit · Vollzeit arbeiten", "yarı · tam zamanlı çalışmak", "Seit März arbeitet sie wieder in Vollzeit.", "Marttan beri yine tam zamanlı çalışıyor."],
      ["Frühschicht · Spätschicht haben", "sabah · akşam vardiyasında olmak", "Morgen habe ich Frühschicht und muss um vier aufstehen.", "Yarın sabah vardiyasındayım, dörtte kalkmam lazım."],
      ["sich bewerben", "başvurmak", "Er bewirbt sich um eine Stelle als Fahrer.", "Şoförlük işine başvuruyor.", "sich bewerben um + Akkusativ"],
      ["Der Arbeitstag beginnt um …", "İş günü saat …'de başlıyor", "Der Arbeitstag beginnt um neun und endet um fünf.", "İş günü dokuzda başlıyor, beşte bitiyor."]
    ]
  },
  {
    level: "A2",
    cat: "Sağlık",
    items: [
      ["sich erkälten", "üşütmek", "Zieh eine Mütze an, sonst erkältest du dich.", "Bere tak, yoksa üşütürsün."],
      ["Ich habe Fieber und Husten.", "Ateşim ve öksürüğüm var.", "Seit drei Tagen habe ich Fieber und Husten.", "Üç gündür ateşim ve öksürüğüm var."],
      ["Ich war beim Arzt.", "Doktordaydım.", "Heute Morgen war ich beim Arzt, es ist nichts Schlimmes.", "Bu sabah doktordaydım, kötü bir şey yok.", "Gitmek → zum Arzt, orada olmak → beim Arzt"],
      ["Medikamente verschreiben", "ilaç yazmak", "Kann mir der Arzt andere Medikamente verschreiben?", "Doktor bana başka ilaçlar yazabilir mi?"],
      ["im Bett bleiben", "yatakta kalmak", "Bleib heute lieber im Bett!", "Bugün yatakta kalsan iyi olur!"],
      ["die Krankmeldung", "hastalık raporu", "Mein Chef braucht die Krankmeldung bis morgen.", "Patronumun yarına kadar hastalık raporuna ihtiyacı var."],
      ["Mir geht es schon besser.", "Artık daha iyiyim.", "Mir geht es schon besser, ab Montag arbeite ich wieder.", "Artık daha iyiyim, pazartesiden itibaren yine çalışıyorum."]
    ]
  },
  {
    level: "A2",
    cat: "Alışveriş & Şikâyet",
    items: [
      ["umtauschen", "(ürün) değiştirmek", "Kann ich den Pullover umtauschen? Er ist zu klein.", "Kazağı değiştirebilir miyim? Çok küçük."],
      ["kaputt sein · nicht funktionieren", "bozuk olmak · çalışmamak", "Die Waschmaschine funktioniert nicht, ich glaube, sie ist kaputt.", "Çamaşır makinesi çalışmıyor, sanırım bozuk."],
      ["Ich habe … gekauft, aber …", "… aldım ama …", "Ich habe bei Ihnen eine Lampe gekauft, aber sie ist kaputt.", "Sizden bir lamba aldım ama bozuk.", "Şikâyet e-postasına böyle başlayabilirsin"],
      ["der Kassenbon · die Quittung", "kasa fişi · makbuz", "Ohne Kassenbon können wir nichts machen.", "Fiş olmadan bir şey yapamayız."],
      ["das Geld zurückbekommen", "parayı geri almak", "Sie bekommen Ihr Geld natürlich zurück.", "Paranızı elbette geri alacaksınız."],
      ["im Angebot sein", "indirimde olmak", "Orangen sind heute im Angebot.", "Portakal bugün indirimde."],
      ["anprobieren", "(giysi) denemek", "Probieren Sie den Mantel ruhig an!", "Paltoyu rahatça deneyin!"],
      ["eine Nummer größer · kleiner", "bir numara büyük · küçük", "Die Hose ist zu weit, ich brauche sie eine Nummer kleiner.", "Pantolon çok bol, bir numara küçüğü lazım."]
    ]
  },
  {
    level: "A2",
    cat: "Tatil & Gezi",
    items: [
      ["in Urlaub fahren", "tatile gitmek", "Wann fahrt ihr dieses Jahr in Urlaub?", "Bu yıl ne zaman tatile gidiyorsunuz?"],
      ["ein Hotel · ein Zimmer buchen", "otel · oda ayırtmak", "Ich habe online ein Zimmer mit Frühstück gebucht.", "İnternetten kahvaltılı bir oda ayırttım."],
      ["reservieren", "rezervasyon yapmak", "Haben Sie reserviert? — Ja, auf den Namen Demir.", "Rezervasyonunuz var mı? — Evet, Demir adına."],
      ["Der Flug war günstig · teuer.", "Uçuş uygundu · pahalıydı.", "Der Flug war teuer, weil gerade Ferien sind.", "Uçuş pahalıydı çünkü şu an tatil dönemi."],
      ["am Meer · in den Bergen", "deniz kenarında · dağlarda", "Machst du lieber am Meer oder in den Bergen Urlaub?", "Tatili deniz kenarında mı yoksa dağlarda mı yapmayı seversin?"],
      ["Das Wetter war herrlich · schlecht.", "Hava harikaydı · kötüydü.", "Das Wetter war schlecht, aber wir hatten trotzdem Spaß.", "Hava kötüydü ama yine de eğlendik."],
      ["Fotos machen", "fotoğraf çekmek", "Können Sie bitte ein Foto von uns machen?", "Bizim bir fotoğrafımızı çeker misiniz lütfen?"],
      ["Sehenswürdigkeiten besichtigen", "gezilecek yerleri gezmek", "Am ersten Tag besichtigen wir die Sehenswürdigkeiten.", "İlk gün gezilecek yerleri geziyoruz."]
    ]
  },
  {
    level: "A2",
    cat: "Rica, Kural & E-posta",
    items: [
      ["Könnten Sie …?", "…ebilir misiniz? (kibar)", "Könnten Sie mir das Formular erklären?", "Bana formu açıklayabilir misiniz?"],
      ["Würdest du …?", "… yapar mısın? (kibar)", "Würdest du am Wochenende meine Blumen gießen?", "Hafta sonu çiçeklerimi sular mısın?"],
      ["Ich brauche …", "…'e ihtiyacım var", "Ich brauche noch zwei Dokumente für die Anmeldung.", "Kayıt için iki belgeye daha ihtiyacım var.", "brauchen + Akkusativ"],
      ["verboten · erlaubt sein", "yasak · serbest olmak", "Fotografieren ist erlaubt, aber Essen ist verboten.", "Fotoğraf çekmek serbest ama yemek yemek yasak."],
      ["Man darf hier nicht …", "Burada … yapılmaz.", "Man darf hier nicht laut telefonieren.", "Burada yüksek sesle telefonda konuşulmaz."],
      ["Sehr geehrte Damen und Herren,", "Sayın yetkililer,", "Sehr geehrte Damen und Herren, ich interessiere mich für Ihren Sprachkurs.", "Sayın yetkililer, dil kursunuzla ilgileniyorum.", "Resmi e-posta açılışı; virgülden sonra küçük harfle devam et"],
      ["Vielen Dank für …", "… için çok teşekkürler", "Vielen Dank für die schnelle Antwort.", "Hızlı cevabınız için çok teşekkürler.", "für + Akkusativ"],
      ["Ich habe eine Bitte.", "Bir ricam var.", "Ich habe eine Bitte: Könntest du morgen etwas früher kommen?", "Bir ricam var: Yarın biraz daha erken gelebilir misin?"],
      ["Bescheid sagen · geben", "haber vermek", "Ich gebe dir morgen Bescheid.", "Sana yarın haber veririm."],
      ["Melde dich bald!", "Yakında haber ver!", "Ich hoffe, es geht dir gut. Melde dich bald!", "Umarım iyisindir. Yakında haber ver!", "Samimi e-posta sonu için"],
      ["Ich freue mich, von dir zu hören.", "Senden haber almak beni sevindirir.", "Schreib mir, wenn du Zeit hast. Ich freue mich, von dir zu hören.", "Vaktin olunca bana yaz. Senden haber almak beni sevindirir."]
    ]
  },
  {
    level: "A2",
    cat: "Günlük Konuşma",
    items: [
      ["Zum Glück …", "Neyse ki …", "Zum Glück habe ich einen Regenschirm dabei.", "Neyse ki yanımda şemsiye var."],
      ["hoffentlich", "umarım", "Hoffentlich finden wir einen Parkplatz.", "Umarım park yeri buluruz."],
      ["verschlafen", "uyuyakalmak", "Mein Wecker war aus, deshalb habe ich verschlafen.", "Alarmım kapalıydı, bu yüzden uyuyakaldım."],
      ["den Bus · den Zug verpassen", "otobüsü · treni kaçırmak", "Ich habe den Bus verpasst und musste ein Taxi nehmen.", "Otobüsü kaçırdım ve taksiye binmek zorunda kaldım."],
      ["Entschuldigung für die Verspätung!", "Geciktiğim için özür dilerim!", "Entschuldigung für die Verspätung, ich habe im Stau gestanden.", "Geciktiğim için özür dilerim, trafikte kaldım."],
      ["Beeil dich!", "Acele et!", "Beeil dich, die anderen warten schon!", "Acele et, diğerleri bekliyor!"],
      ["Mach dir keine Sorgen.", "Endişelenme.", "Mach dir keine Sorgen, wir haben genug Zeit.", "Endişelenme, yeterince vaktimiz var."],
      ["Es klappt (nicht).", "Oluyor. / Olmuyor.", "Am Donnerstag klappt es leider nicht.", "Perşembe maalesef olmuyor."]
    ]
  }
];
