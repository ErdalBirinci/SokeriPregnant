<p align="center">
  <img src="icons/icon-192.png" width="96" height="96" alt="SokeriPregnant uygulama simgesi">
</p>

<h1 align="center">SokeriPregnant</h1>

<p align="center">
  Hamilelikte ve hamilelik planında glukoz verilerini kendi hedef aralığınıza göre görmek için<br>
  <strong>gizli, çevrimdışı çalışan, kurulabilir bir PWA.</strong>
</p>

<p align="center">
  <a href="https://erdalbirinci.github.io/SokeriPregnant/"><strong>Canlı uygulama</strong></a> ·
  <a href="https://erdalbirinci.github.io/SokeriPregnant/tests.html">Tarayıcı testleri</a> ·
  <a href="https://github.com/ErdalBirinci/SokeriPregnant">GitHub deposu</a>
</p>

> **Önemli:** SokeriPregnant bir tıbbi cihaz değildir. Tıbbi tavsiye vermez, insülin dozu hesaplamaz, tanı koymaz ve gebelik sonucu hakkında tahmin yapmaz. Hedef aralık değerleri önermez veya önceden doldurmaz. Bakım ekibinizin planına her zaman uyun.

**Sürüm:** 1.1.0 · **Teknoloji:** Vanilla HTML / CSS / JavaScript · **Derleme adımı yok** · **npm yok** · **Harici kaynak yok**

---

## İçindekiler

- [Genel bakış](#genel-bakış)
- [Ekran görüntüleri](#ekran-görüntüleri)
- [Özellikler](#özellikler)
- [Tıbbi güvenlik ve sınırlar](#tıbbi-güvenlik-ve-sınırlar)
- [Gizlilik ve güvenlik](#gizlilik-ve-güvenlik)
- [CSV formatları ve içe aktarma sihirbazı](#csv-formatları-ve-içe-aktarma-sihirbazı)
- [Kurulum](#kurulum)
- [Kullanım akışı](#kullanım-akışı)
- [Proje yapısı](#proje-yapısı)
- [Depolama biçimi ve yedekler](#depolama-biçimi-ve-yedekler)
- [Testler ve doğrulama](#testler-ve-doğrulama)
- [Erişilebilirlik](#erişilebilirlik)
- [Bilinen sınırlamalar](#bilinen-sınırlamalar)
- [GitHub Pages yayını](#github-pages-yayını)
- [Manuel QA ve cihaz testleri](#manuel-qa-ve-cihaz-testleri)

---

## Genel bakış

SokeriPregnant, tip 1 diyabetli hamile veya hamilelik planlayan kişilerin CGM (sürekli glukoz izleme) dışa aktarımlarını veya parmak ucu ölçümlerini içe almasına yardımcı olur. Uygulama, kullanıcının **kendi girdiği hedef aralığa** göre glukozun zamanının ne kadarının **hedefin altında, hedef aralıkta ve hedefin üstünde** geçtiğini gösterir.

Amaç yorum yapmak veya tedavi önermek değildir. Amaç, kişisel eğilimleri görmek ve randevulara hazırlanmaktır.

- **Tamamen tarayıcıda çalışır.** Veri cihazdan çıkmaz.
- **Çevrimdışı açılır.** İlk yüklemeden sonra uygulama kabuğu önbellekten gelir.
- **Kurulabilir.** Android, iPhone ve masaüstünde ana ekrana veya uygulama listesine eklenebilir.
- **Hesap istemez.** Kayıt, e-posta, analitik, çerez, reklam, CDN veya harici yazı tipi yoktur.
- **Altı dilde arayüz** sunar: İngilizce (varsayılan), Türkçe, İspanyolca, Fransızca, Almanca ve Arapça. Arayüz açık, 3D premium bir tasarıma sahiptir; Arapça sağdan sola düzenlenir.

> Ekran görüntüleri, uygulama içindeki **kurgusal örnek veri** ile alınmıştır. Gerçek bir kişinin sağlık verisi içermez.

---

## Ekran görüntüleri

### Mobil görünüm

| Karşılama ve güvenlik notları | Özet: hedef aralık dağılımı | Günlük iz |
| --- | --- | --- |
| <img src="docs/screenshots/01-onboarding.png" width="250" alt="SokeriPregnant karşılama ekranı: tıbbi cihaz değildir, veriler cihazdan çıkmaz, hedef aralığı kullanıcı girer."> | <img src="docs/screenshots/02-home.png" width="250" alt="Özet ekranı: hedef altında yüzde 0, hedef aralıkta yüzde 89, hedef üstünde yüzde 11."> | <img src="docs/screenshots/04-daily-trace.png" width="250" alt="Günlük iz: hedef bantlı glukoz grafiği, seçili ölçüm 129 mg/dL saat 10:00 ve klavye ipucu."> |
| İlk açılışta dil seçimi, tıbbi sınırlar ve gizlilik açıkça anlatılır. | Büyük yüzdeler, desenli dağılım çubuğu ve kullanılan hedef aralık birlikte görünür. | Saat saat glukoz eğrisi, eşik çizgileri, seçili nokta ve tek tab duraklı klavye gezinmesi. |

| Ambulatuvar glukoz profili (AGP) | Takvim ısı haritası | Haftalık gebelik haftaları |
| --- | --- | --- |
| <img src="docs/screenshots/05-agp.png" width="250" alt="AGP grafiği: 10-90 ve 25-75 yüzdelik bantları, medyan çizgisi ve hedef bant."> | <img src="docs/screenshots/06-calendar.png" width="250" alt="Takvim: günlük hedef aralıkta kalma yüzdesini gösteren renkli ve desenli hücreler."> | <img src="docs/screenshots/07-weekly.png" width="250" alt="Gebelik haftalarına göre yığılmış çubuklar ve trimester ayırıcı."> |
| 30 dakikalık pencerelerde yüzdelik bantlar, medyan ve hedef bant. | Her günde yüzde metni ve desen; ayrıca tam veri tablosu. | Trimester sınırları ile haftalık hedef altı / aralık / üstü dağılımı. |

| Randevu özeti | CSV içe aktarma sihirbazı | Koyu tema |
| --- | --- | --- |
| <img src="docs/screenshots/08-summary.png" width="250" alt="Randevu özeti: dönem, kullanılan hedef aralıklar, dönem istatistikleri ve yazdırılabilir sayfa."> | <img src="docs/screenshots/10-csv-wizard.png" width="250" alt="CSV sihirbazı: algılanan FreeStyle Libre düzeni, sütun eşleştirme alanları ve önizleme."> | <img src="docs/screenshots/09-dark-home.png" width="250" alt="Koyu temada özet ekranı: yüzdeler, dağılım çubuğu ve hedef aralık kartı."> |
| Yazdırılabilir tek sayfa: dönem, aralıklar, istatistikler, AGP, haftalık grafik ve sorular. | Algılanan düzen, ayırıcı, başlık satırı ve eşleştirme alanları; her zaman elle düzeltilebilir. | Açık, koyu veya sistemle uyumlu tema. |

### Masaüstü görünüm

<p align="center">
  <img src="docs/screenshots/03-desktop-home.png" width="820" alt="Masaüstünde SokeriPregnant özet ekranı: sol menü, örnek veri bildirimi, dönem seçici, dağılım kartı, hedef aralık kartı ve ham okuma özeti.">
</p>

---

## Özellikler

### Dil, birim ve hedef aralık

- **Altı dil:** İngilizce (varsayılan), Türkçe, İspanyolca, Fransızca, Almanca ve Arapça. Dil ilk açılışta ve Ayarlar'dan değiştirilebilir. İngilizce ve Türkçe metinler `js/i18n.js`, diğer dört dil `js/i18n-es.js`, `js/i18n-fr.js`, `js/i18n-de.js` ve `js/i18n-ar.js` dosyalarında tutulur. Tüm diller aynı 736 anahtarı içerir; Arapça `dir="rtl"` ile sağdan sola gösterilir.
- **mg/dL ve mmol/L** birimleri. Dönüşüm: `1 mmol/L = 18,016 mg/dL`. Değerler her zaman mg/dL olarak saklanır.
- **Hedef değer önerilmez veya önceden doldurulmaz.** Kullanıcı, bakım ekibinin verdiği aralığı kendisi girer. Ekranda şu not yer alır: *"Bakım ekibinizin size verdiği hedef aralığı girin. SokeriPregnant hedef değer önermez."*
- **Altı eşik alanı:** çok düşük (isteğe bağlı), düşük, hedef alt sınır, hedef üst sınır, yüksek ve çok yüksek (isteğe bağlı). Sıralama ve makul sınırlar anlaşılır hata mesajlarıyla doğrulanır.
- **Birden fazla aralık profili ve isteğe bağlı başlangıç tarihi.** Her okuma, kendi tarihinde geçerli olan profille değerlendirilir (başlangıç tarihi okuma tarihinden önce veya aynı olan en son profil). Yeni profil eklendiğinde eski veriler eski profiliyle kalır. Başlangıç tarihi olmayan tek bir profil tüm geçmişe uygulanır.

### Veri girişi

- **CSV içe aktarma sihirbazı:** FreeStyle Libre / LibreView, Dexcom Clarity, Medtronic CareLink ve genel CSV dosyaları için en iyi çaba ile düzen algılama. Ardından her zaman sütun eşleştirme ve ilk 10 satırın canlı önizlemesi gelir.
  - BOM, meta veri satırları, virgül / noktalı virgül / sekme ayırıcıları, ondalık virgül, tırnaklı alanlar, karışık kayıt türleri, boş hücreler, bölgesel tarih biçimleri ve desteklenen satıcıların Almanca / İspanyolca başlıkları desteklenir.
  - Ayrıştırma ve eşleştirme Blob URL'li bir **Web Worker** içinde çalışır; sayfa donmaz ve ilerleme duyurulur.
- **Yinelenenleri ayıklama:** zaman damgası + kaynak eşleşmesine göre. Sonuç ekranı yeni okuma, atlanan yinelenen ve yok sayılan satır sayılarını nedenleriyle gösterir.
- **Makullük filtresi:** 20–600 mg/dL dışındaki değerler yok sayılır ve görünür biçimde sayılır.
- **Manuel giriş:** değer, tarih/saat ve kaynak (parmak ucu veya diğer). Parmak ucu okumaları elmas işaretiyle gösterilir ve Ayarlar'da "CGM + manuel" seçilmedikçe hedef aralık istatistiklerine girmez. Okumalar düzenlenebilir veya onayla silinebilir.
- **Örnek veri:** Ayarlar → *Örnek veri yükle* yaklaşık 59 günlük kurgusal CGM verisi, kurgusal profil, tahmini doğum tarihi (EDD) ve zaman çizelgesi üretir. Ekranda şerit ve filigranla açıkça işaretlenir. Etkin olduğu sürece gerçek okumalar gizlenir, ekleme/içe aktarma engellenir ve örnek veri dışa aktarılmaz veya gerçek veriyle karışmaz. Tek dokunuşla kaldırılır.

### Gebelik zaman çizelgesi

- **EDD (tahmini doğum tarihi) veya LMP (son adet tarihi)** ile 280 günlük hesaplama.
- Gebelik haftası + gün olarak gösterim ve *"tahminidir; bakım ekibinizin tarihlendirmesi önceliklidir"* notu.
- Ayarlanabilir trimester kuralı (varsayılan 13w6d / 27w6d).
- **Planlama modu** (gebelik etiketleri gizlenir) ve isteğe bağlı doğum tarihi sonrası **doğum sonrası mod**. Doğum tarihi takvimde işaretlenir; gebelik etiketleri doğumdan sonra durur.

### Metrikler

- Zaman ağırlıklı **hedef altı / hedef aralık / hedef üstü** yüzdeleri, çok düşük ve çok yüksek bantları.
- Ortalama, standart sapma, CV%, en düşük, en yüksek, okuma sayısı ve **CGM kapsamı**.
- İsteğe bağlı **gece / gündüz** ayrımı ve ayarlanabilir gece penceresi.
- Boşluk sınırından uzun aralar (varsayılan 20 dakika) "hedef aralıkta" sayılmaz; eksik veri olarak işlenir.
- Kapsam, seçilen dönemdeki CGM okumalarının beklenen okumalara oranıdır. Beklenen aralık otomatik veya 1 / 5 / 15 dakika seçilebilir; uyarı eşiği kullanıcı tarafından ayarlanır. Bu klinik bir eşik değildir.
- **GMI veya tahmini HbA1c hiçbir yerde gösterilmez.**

### Grafikler ve görünümler

Tüm grafikler elle yazılmış **satır içi SVG**'dir. Her grafiğin metin/tablo alternatifi ve erişilebilir adı vardır.

- **Özet:** büyük sade yüzdelerle yatay yığılmış çubuk ve kullanılan hedef aralık.
- **Günlük iz:** hedef bant, eşik çizgileri, parmak ucu işaretleri, önceki/sonraki gün gezinmesi, dokunmatikte kaydırma ve tek klavye tab durağı. Okumalar arasında Sol/Sağ oklarla, ilk/son okumaya Home/End ile gidilir; tam değer ve saat gösterilir.
- **AGP (Ambulatuvar Glukoz Profili):** günün saatine göre 10.–90. ve 25.–75. yüzdelik bantları ve medyan.
- **Takvim ısı haritası:** günlük hedef aralıkta kalma yüzdesine göre renk ve desen; her hücrede yüzde metni, erişilebilir açıklama/legend ve günlük tam tablo.
- **Gebelik haftalarına göre haftalık çubuklar:** trimester ayırıcılarıyla.
- **İki dönemi karşılaştır:** son 7/14/30 gün ile önceki 7/14/30 gün; yalnızca mutlak farklar (A − B), yorum veya iyi/kötü etiketi yok.
- **Randevu özeti:** dönem, kullanılan aralık profili/profilleri, özet sayılar, AGP, haftalık grafik, serbest metin *"Bakım ekibime sorularım"* alanı ve alt bilgi: *"SokeriPregnant tarafından cihazda oluşturuldu. Tıbbi tavsiye değildir."*

### Dışa / içe aktarma, yedekleme ve gizlilik

- **İstatistik CSV** ve **düz (şifresiz) ham JSON** dışa aktarma.
- **İsteğe bağlı şifre korumalı JSON yedeği:** ayrı bir yedek parolasıyla WebCrypto PBKDF2-SHA256 (600.000 tur, rastgele 16 baytlık tuz) + AES-GCM. Dışa aktarılan dosyada okunabilir okuma yoktur.
- **JSON içe aktarma:** sıkı şema doğrulaması, önizleme, birleştirme veya değiştirme kipi (değiştirme ikinci bir onay ister). Şifreli yedek içe aktarma da aynı önizleme akışını kullanır.
- **Her şeyi sil:** iki adımlı onay.
- **İsteğe bağlı uygulama kilidi:** PIN veya parola; WebCrypto PBKDF2-SHA256 (600.000 tur, rastgele 16 bayt tuz) + AES-GCM. Açılışta kilit ekranı, hareketsizlik sonrası otomatik kilitleme (kapalı / 1 / 5 / 10 / 15 / 30 / 60 dakika), başlıkta **"Sayıları gizle"** düğmesi. Kilit kurulumu, kilitlemeden önce JSON yedeği indirme kısayolu sunar. Uygulama arka plana gittiğinde düz bir gizlilik perdesi içeriği örter.
- **"Sayıları gizle":** glukoz değerlerini, yüzdeleri, sayıları ve saatleri arayüzde maskeler. Depolanan veriyi değiştirmez.

### Tasarım, erişilebilirlik ve PWA

- Mobil öncelikli, sıcak açık fırın `#F7F6F2`, yumuşak adaçayı / turkuaz, lavanta ve kum tonları. Aralık renkleri her zaman **desen + etiket + metin** ile birlikte kullanılır. Acil belirtiler sayfası dışında kırmızı "başarısız" stili yoktur.
- Açık / koyu / sistemle uyumlu tema, **büyük metin modu**, görünür odak, klavye desteği, `prefers-reduced-motion` desteği, atlama bağlantısı (skip link).
- Günlük izde tek tab durağı ve ok tuşlarıyla gezinme; grafik özetleri ekran okuyucuya bir kez duyurulur; görsel eksenler yardımcı teknolojiden gizlenir.
- CSV içe aktarmada başlangıç, çeyrek kilometre taşları ve sonuç `aria-live` ile duyurulur; her satır partisi duyurulmaz.
- Diyaloglar: başlığa odak, Tab ile odak diyalog içinde kalır, Escape kapatır, odak açan öğeye döner; yıkıcı onaylarda başlangıç odağı **Vazgeç**'tedir.
- **PWA:** `manifest.json`, 192/512 ve maskable simgeler, önbellek öncelikli uygulama kabuğu, sürümlenmiş önbellek ve eski önbellek temizliği. Android'de geri düğmesi açık menüyü veya diyaloğu uygulamadan çıkmadan önce kapatır.

---

## Tıbbi güvenlik ve sınırlar

SokeriPregnant **tıbbi bir cihaz değildir** ve herhangi bir durumu teşhis etmek, tedavi etmek, izlemek veya önlemek amacı taşımaz.

- Tıbbi tavsiye vermez; insülin dozu hesaplamaz veya önermez; gebelik sonucu ya da riski tahmin etmez; glukozun "iyi" veya "kötü" olduğunu söylemez.
- Hedef değer önermez. Varsayılan veya önceden doldurulmuş aralık yoktur. Aralık girilmemişse ham veriler görülebilir (günlük iz ve AGP yüzdesiz), ancak aralık istatistikleri için kullanıcının kendi aralığı gerekir.
- Ketondan, tansiyondan, kilodan veya başka bir klinik değerden yorum çıkarmaz. Yalnızca glukozu izler.
- Kullanıcı her zaman bakım ekibinin planını izlemelidir. Her istatistik ekranının altında *"Bu sayılar hakkında bakım ekibinizle konuşun."* notu bulunur.
- Kullanıcı kendini iyi hissetmiyorsa veya acil belirtiler varsa uygulamadaki **"Acil belirtileriniz mi var?"** sayfası acil hizmetlerle (varsayılan **112**, değiştirilebilir) veya bakım ekibiyle iletişime geçmeyi söyler. Bu sayfa açılıştan, kilit ekranından ve menüden her zaman erişilebilir.

---

## Gizlilik ve güvenlik

- **Hiçbir veri cihazdan çıkmaz.** Hesap, kayıt, ad/e-posta alanı, analitik, telemetri, çerez, parmak izi, CDN, harici yazı tipi, komut dosyası, görsel veya izleyici yoktur.
- **İçerik Güvenliği Politikası (CSP):** `connect-src 'none'`; görseller yalnızca aynı kaynak / data / blob; komut dosyaları aynı kaynak veya Blob URL (yerel Web Worker için). `object-src 'none'`, `media-src 'none'`, `form-action 'self'`.
- **Veri depolama:** öncelikle **IndexedDB**, yedek olarak **localStorage**; her zaman `try/catch` içinde. Depolama kullanılamıyorsa uygulama açıklayıcı bir uyarı gösterir ve veriyi yalnızca oturum boyunca bellekte tutar.
- CSV ayrıştırma, istatistikler, grafikler, dışa/içe aktarma tamamen tarayıcıda çalışır.
- **Uygulama kilidi:** etkinleştirildiğinde veri, cihazda depolanmadan önce WebCrypto ile şifrelenir. PBKDF2-SHA256 (rastgele tuz, 600.000 tur) AES-GCM anahtarı üretir; depolanan kayıt yalnızca tuz, IV, şifreli metin, tur sayısı ve dil/acil numara ipuçlarını içerir.
  - Paylaşılan veya kaybolmuş bir telefonda meraklı erişime karşı korur. Kararlı bir saldırgana, kötü amaçlı yazılıma, ele geçirilmiş cihaza/tarayıcıya, ekran görüntüsüne veya PIN'i bilen birine karşı tam koruma sağlamaz.
  - PIN/parola unutulursa şifreli veri kurtarılamaz. Kilit kurulumunda JSON yedeği indirme seçeneği sunulur; kilit sıfırlama şifreli yerel veriyi siler.
  - Düz JSON ve CSV dışa aktarmaları **şifresizdir**; güvenli saklayın. İsteğe bağlı şifreli JSON yedeği ayrı bir yedek parolasıyla tarayıcıda şifrelenir. Dosyayı ele geçiren biri parolaları çevrimdışı deneyebilir; yedek parolası unutulursa yedek kurtarılamaz.
  - Kilit kapalıyken veri tarayıcı profilinde şifresiz saklanır.
  - Otomatik kilit uygulama çalışırken çalışır; sayfa gizliyken dönüşte süre dolmuşsa kilitlenir.
- **"Sayıları gizle"** yalnızca arayüzü maskeler; depolanan veriyi değiştirmez.
- Tarayıcı site verilerini temizlemek her şeyi siler; bulut kopyası yoktur. Kişisel yedek için şifreli JSON yedeği veya düz ham JSON dışa aktarmayı kullanın.
- Servis çalışanı yalnızca uygulamanın kendi statik dosyalarını önbelleğe alır; kullanıcı verisini asla önbelleğe almaz veya göndermez.

---

## CSV formatları ve içe aktarma sihirbazı

Otomatik algılama **en iyi çaba varsayımıdır**. Sensörler ve satıcılar dışa aktarma biçimlerini değiştirebilir; bölgesel ayarlar farklıdır. Eşleştirme adımı her zaman gösterilir, böylece her dosya elle düzeltilebilir veya tanınmayan bir dosya bile içe aktarılabilir.

### FreeStyle Libre / LibreView

Tipik güncel LibreView dışa aktarımı, başlık/meta veri satırlarının üzerinde 19 sütunlu bir başlık ve karışık kayıt türleri içerir:

```text
Glucose Data,Generated on,03-01-2026 09:00 UTC,Generated by,Test Person
Device,Serial Number,Device Timestamp,Record Type,Historic Glucose mg/dL,Scan Glucose mg/dL,...
FreeStyle Libre 3,123,03-01-2026 12:05 AM,0,102,,
FreeStyle Libre 3,123,03-01-2026 12:25 AM,1,,118,
```

- Virgül veya noktalı virgül dışa aktarmaları ve Almanca / İspanyolca yerelleştirilmiş başlıklar (ör. `Gerätezeitstempel` / `Sello de tiempo del dispositivo`, `Historische Glukose` / `Historial de glucosa`) desteklenir.
- Zaman damgası: 12 saatlik `MM-DD-YYYY hh:mm AM/PM` veya 24 saatlik gün-önce biçimler (`DD-MM-YYYY HH:mm`, `DD.MM.YYYY HH:mm`, `DD/MM/YYYY HH:mm`).
- Glukoz: **Historic Glucose** sütunu. Tarama (scan) glukozu ve diğer kayıt türleri varsayılan kayıt türü filtresiyle (`Record Type = 0`) atlanır.
- Birim: başlıktan çıkarılır (`mg/dL` veya `mmol/L`, ondalık virgül dahil).

### Dexcom Clarity

Güncel Clarity dışa aktarımları 14 sütun, tırnaklı alanlar, isteğe bağlı BOM ve başlık üstünde meta veri/uyarı satırları içerir:

```text
Index,Timestamp (YYYY-MM-DDThh:mm:ss),Event Type,Event Subtype,Patient Info,Device Info,Source Device ID,Glucose Value (mg/dL),...
1,,FirstName,,Test,,,,,
2,2026-03-01T08:00:00,EGV,,,,iOS G7,110,...
3,2026-03-01T08:07:00,Calibration,,,,iOS G7,121,...
```

- Virgül veya noktalı virgül ve Almanca / İspanyolca başlıklar (ör. `Zeitstempel` / `Marca temporal`, `Ereignisart` / `Tipo de evento`, `Glukosewert` / `Valor de glucosa`) desteklenir.
- Zaman damgası: cihaz yerel saatinde ISO 8601 (veya dosya belirtiyorsa UTC; saat dilimi davranışı seçilebilir).
- Glukoz: `Glucose Value` / `Glukosewert` / `Valor de glucosa`; birim başlıktan, ondalık virgüllü `mmol/L` dahil.
- Filtre: `Event Type = EGV`; kalibrasyon, uyarı, karbonhidrat ve diğer satırlar yok sayılır. `High`/`Low`/`Niedrig` gibi sayısal olmayan etiketler atlanır.

### Medtronic CareLink

MiniMed 780G ve Guardian 4 CareLink dışa aktarımları hasta ön bilgisi, işaretçi satırları ve Pompa/Sensör bölümleri için tekrarlanan başlıklarla bölümlenir:

```text
Last Name;First Name;Patient ID;System ID;Start Date;End Date;Device;MiniMed 780G MMT-1886;...
"Test";"Person";"";"";"04.07.2026 00:00:00";"05.07.2026 00:00:00";"Serial Number";XXXXXXXXXX;...
...
-------;MiniMed 780G MMT-1886;Sensor;XXXXXXXXXX;-------
Index;Date;Time;...;Sensor Glucose (mg/dL);ISIG Value;...
94,00000;2026/07/05;03:43:00;...;108;19,24;...
```

- Bölümlenmiş Pompa/Sensör dışa aktarımları, ayrı tarih ve saat sütunları ve şu bölgesel biçimler desteklenir: `YYYY/MM/DD` + 24 saat, `MM/DD/YYYY` + 12 saat, gün-önce `DD/MM/YYYY` + 24 saat ve noktalı virgül.
- Glukoz: `Sensor Glucose`; ISIG yok sayılır. Pompa satırları, tekrarlanan başlıklar, bölüm işaretçileri ve sensör glukozu olmayan olay satırları atlanır.
- Birim: başlıktan, ondalık virgüllü `mmol/L` dahil. Diğer sütunlardaki ondalık virgüller yok sayılır.
- Filtre: ek filtre gerekmez; `Sensor Glucose` hücresi boş olan satırlar atlanır.

### Genel CSV / diğer dışa aktarıcılar

- Virgül, noktalı virgül veya sekme ayırıcıları algılanır.
- Başlık satırı İngilizce, Türkçe, Almanca ve İspanyolca anahtar kelimelerle bulunur (ör. `Timestamp`, `Date`, `Time`, `Glucose`, `Tarih`, `Saat`, `Glukoz`, `Şeker`, `Zeitstempel`, `Glukose`, `Fecha`, `Glucosa`). Başlık satırı olmayan dosyalar 1. satırdan veri sayılır ve sütunlar numaralandırılır.
- Glukoz değerlerinde ondalık virgül (`5,6`) ve ondalık nokta kabul edilir; birim sihirbazda seçilmelidir.
- `mmol` içeren başlıktan mmol/L çıkarılabilir; aksi halde önce mg/dL varsayılır.

### Eşleştirme adımı (her zaman gösterilir)

Dosya okunduktan sonra sihirbaz ayırıcı, başlık satırı, algılanan düzen ve satır sayısı için rozetler gösterir; ardından kullanıcı şunları görür:

1. **Zaman damgası düzeni** – tek birleşik zaman damgası sütunu veya ayrı tarih ve saat sütunları.
2. **Zaman damgası sütunu** (veya **tarih sütunu** + **saat sütunu**), **Glukoz sütunu** – tüm sütunlar numaralandırılmış başlık adıyla listelenir.
3. **Birim** – mg/dL veya mmol/L.
4. **Zaman damgası biçimi** – Otomatik, ISO 8601, YYYY-MM-DD HH:MM, YYYY-MM-DD HH:MM AM/PM, Gün-Ay-Yıl, Ay-Gün-Yıl, Gün.Ay.Yıl, Gün/Ay/Yıl AM/PM, Ay/Gün/Yıl AM/PM.
5. **Saat dilimi davranışı** – dosya saatini yerel saat say veya UTC sayıp yerel saate çevir. Açık `Z` veya ofset içeren ISO zaman damgaları her zaman doğru biçimde yerel saate çevrilir.
6. **Kayıt türü filtresi (isteğe bağlı)** – yalnızca seçilen sütun seçilen değere eşitse içe aktar (ör. `Record Type = 0` veya `Event Type = EGV`). Boş glukoz hücreleri her zaman atlanır.
7. **İlk 10 satırın önizlemesi** – ham saat, ham glukoz, ayrıştırılmış yerel saat, ayrıştırılmış değer ve durum (Hazır, Atlanıyor: glukoz satırı değil, boş, sayısal değil, 20–600 mg/dL dışında veya yinelenen).

**İçe Aktar** ile commit edin veya **Vazgeç** ile değişiklik yapmadan çıkın. Sonuç ekranı yeni okumaları, atlanan yinelenenleri, yok sayılan satırları ve neden dağılımını raporlar. Aynı dosyayı tekrar içe aktarmak sıfır yeni okuma ekler.

### Diğer giriş notları

- CSV içe aktarma sonrası okumalar `source: "cgm"` olarak saklanır; manuel girişler `fingerstick` veya `other` olur.
- Makullük aralığı 20–600 mg/dL'dir (yaklaşık 1,1–33,3 mmol/L). Dışındaki değerler yok sayılır ve sayılır.
- Örnek veri yüklüyken CSV içe aktarma engellenir; önce örnek veriyi kaldırın.
- Çok büyük dosyalarda ayrıştırma ve eşleştirme Blob URL'li Web Worker içinde çalışır; sayfa yanıt vermeye devam eder ve ilerleme duyurulur.

---

## Kurulum

### Canlı uygulama

Uygulama GitHub Pages üzerinde yayında:

**https://erdalbirinci.github.io/SokeriPregnant/**

Kendi kopyanızı yayınlamak için aşağıdaki [GitHub Pages yayını](#github-pages-yayını) bölümüne bakın.

### Android (Chrome, Edge, Samsung Internet)

1. HTTPS adresini Chrome'da açın.
2. Tarayıcı menüsünden **Uygulamayı yükle** / **Ana ekrana ekle** seçeneğini seçin (Chrome adres çubuğunda yükleme simgesi de gösterebilir).
3. Onaylayın. SokeriPregnant kendi penceresinde açılır ve ilk başarılı yüklemeden sonra çevrimdışı çalışır.

### iOS / iPadOS (Safari)

1. HTTPS adresini **Safari**'de açın.
2. **Paylaş** → **Ana Ekrana Ekle** seçeneğine dokunun.
3. **Ekle** ile onaylayın. Simge ana ekrana gelir ve uygulama tam ekran açılır. İlk yüklemeden sonra çevrimdışı kullanım çalışır; iOS depolama baskısı altında önbelleği veya site verisini silebilir, bu yüzden JSON yedeği tutun.
4. Kurulu uygulamayı kullanacaksanız verilerinizi oraya girin veya içe aktarın. iOS, Safari ile Ana Ekran uygulaması verilerini ayrı tutabilir. Aralarında taşımak için birinden ham JSON dışa aktarıp diğerine içe aktarın.

### Masaüstü

Chrome/Edge: adres çubuğundaki yükleme simgesini veya menüdeki *SokeriPregnant'ı yükle* seçeneğini kullanın. Firefox/Safari masaüstü: uygulamayı normal sekmede kullanın; servis çalışanı desteklenen yerlerde çevrimdışı önbellek yine çalışır.

---

## Kullanım akışı

1. **Karşılama:** dili seçin ve üç bilgilendirme maddesini okuyup kabul edin. Uygulama tıbbi cihaz olmadığını ve hedef değer önermediğini açıkça söyler.
2. **Hedef aralığı girin:** Özet ekranından *Hedef aralığımı gir* seçeneğine gidin. Bakım ekibinizin verdiği alt ve üst sınırları, isteğe bağlı ek eşikleri girin. Yeni profilde önceden doldurulmuş değer yoktur.
3. **Veri ekleyin:** Veriler → CSV içe aktar veya manuel okuma ekle. Hızlı denemek için Ayarlar → *Örnek veri yükle* seçeneğini kullanabilirsiniz (kurgusal veri, dışa aktarılmaz).
4. **İnceleyin:** Özet'te hedef aralık dağılımı, Günlük iz'de seçili günün okumaları, AGP'de gün içi örüntü, Takvim'de günlük yüzdeler, Haftalık'ta gebelik haftaları ve Karşılaştır'da iki dönem arasındaki mutlak farklar.
5. **Randevuya hazırlanın:** Randevu özeti'ne sorularınızı yazın ve yazdırın ya da PDF olarak kaydedin.
6. **Yedekleyin:** Veriler → şifreli JSON yedeği dışa aktarın (en az 8 karakterlik ayrı bir yedek parolasıyla) veya düz ham JSON dışa aktarın. Gizli kullanım için başlıktaki *Sayıları gizle* düğmesini kullanın.

---

## Proje yapısı

```text
index.html                 Uygulama kabuğu, CSP, kapılar/diyalog/toast kökleri, betik sırası
styles.css                 Tüm stiller, temalar, duyarlı kurallar ve yazdırma sayfası
manifest.json              PWA manifesti (simgeler, tema #F7F6F2, standalone)
sw.js                      Servis çalışanı: önbellek öncelikli uygulama kabuğu, sürümlü önbellek
tests.html                 Tarayıcıda kendi kendini test sayfası
README.md                  Bu dosya
DEVICE-QA.md               Fiziksel cihaz ve manuel QA kontrol listesi
.nojekyll                  GitHub Pages'in Jekyll derlemesini atlaması için boş dosya
.gitignore                 Yerel araç klasörleri ve işletim sistemi dosyaları
icons/
  icon.svg                 Normal simge kaynağı
  icon-maskable.svg        Maskable simge kaynağı (tam taşma, güvenli merkez)
  icon-192.png             Normal simge, 192x192
  icon-512.png             Normal simge, 512x512
  icon-maskable-192.png    Maskable simge, 192x192
  icon-maskable-512.png    Maskable simge, 512x512
js/
  i18n.js                  İngilizce ve Türkçe metinler, dil listesi, yön (LTR/RTL) + sayı/tarih/glukoz biçimleyiciler
  i18n-es.js               İspanyolca metinler (736 anahtar)
  i18n-fr.js               Fransızca metinler (736 anahtar)
  i18n-de.js               Almanca metinler (736 anahtar)
  i18n-ar.js               Arapça metinler (736 anahtar, RTL)
  core.js                  Saf mantık: birimler, gebelik yaşı, trimester, profiller, dönemler,
                           zaman ağırlıklı metrikler, AGP, haftalık istatistikler, takvim matrisi,
                           ayar normalizasyonu, yedek doğrulama, örnek veri üretimi
  csv-core.js              Saf CSV/tarih/glukoz ayrıştırma, düzen algılama, satır eşleştirme, yinelenen ayıklama
  csv.js                   Blob URL'li Web Worker istemcisi ve serileştirilmiş worker ana kodu
  storage.js               IndexedDB + localStorage yedeği, WebCrypto uygulama kilidi ve şifreli yedekler
  charts.js                Elle yazılmış SVG çiziciler (yığılmış çubuk, günlük iz, AGP, haftalık çubuklar)
  app.js                   Görünümler, durum, diyaloglar, olaylar, açılış
  csv-fixtures.js          Testler için sentetik satıcı CSV örnekleri (kurgusal veri)
  tests.js                 Saf fonksiyon test paketi (39 test)
docs/screenshots/          README için uygulamadan alınmış ekran görüntüleri
```

Tüm yollar görelidir; bu yüzden uygulama `/SokeriPregnant/` gibi bir GitHub Pages alt klasöründen değişiklik yapmadan çalışır.

### Depolama biçimi

- **Düz kayıt:** `{ app: "SokeriPregnant", format: "plain", version: 1, data: { ...state } }`.
- **Şifreli kayıt:** `{ app: "SokeriPregnant", format: "encrypted", enc: "aes-gcm", kdf: "PBKDF2-SHA256", iterations: 600000, salt, iv, ciphertext, lang, emergencyNumber }`.
- **Şifreli yedek dosyası:** `{ app: "SokeriPregnant", format: "encrypted-backup", v: 1, enc: "aes-gcm", kdf: "PBKDF2-SHA256", iterations: 600000, salt, iv, ciphertext }`. Şifreli metin, düz yedek yükünün (ham JSON dışa aktarmayla aynı alanlar) JSON metnine çözülür. Uygulama kilidi kayıtları ve şifreli yedek dosyaları ayrı biçimlerdir; birbirlerinin yerine kullanılamaz. Yanlış parola ile bozulmuş şifreli metin ayırt edilemez; ikisi de "parola yanlış veya dosya hasarlı" hatası verir.
- IndexedDB başarısız olursa localStorage `{ __fallback: true, record }` saklar.
- Okuma değerleri kanonik mg/dL'dir; zaman damgaları epoch milisaniyedir; aralık profilleri isteğe bağlı başlangıç tarihi (`YYYY-MM-DD`) tutar.
- Bozuk veya okunamayan depolama zarifçe geri döner; depolama şeridi verinin yalnızca bellekte tutulduğunu açıklar.

---

## Depolama biçimi ve yedekler

### Yedek türleri

| Yöntem | Şifreli mi? | Ne içerir? | Kullanım |
| --- | --- | --- | --- |
| İstatistik CSV | Hayır | Dönem istatistikleri ve özet | Tablo / hekimle paylaşım |
| Ham JSON | Hayır | Okumalar, profiller, ayarlar, sorular | Cihazlar arası taşıma, düz yedek |
| Şifreli JSON yedeği | Evet (AES-GCM + PBKDF2-SHA256) | Ham JSON yükünün şifreli hali | Güvenli kişisel yedek |

- Şifreli yedek için ayrı bir yedek parolası gerekir (en az 8 karakter). Uygulama kilidi parolasından bağımsızdır.
- Yedek parolası unutulursa dosya kurtarılamaz. Yanlış parola ve bozulmuş dosya aynı dostça hatayı verir; diyalog açık kalır.
- JSON içe aktarma önizlemesi birleştirme veya değiştirme sunar. Değiştirme ikinci bir onay ister. Ham JSON içe aktarma sıkı şema doğrulamasından geçer; uygulama kimliği, sürüm, okumalar, profiller ve ayarlar kontrol edilir.
- Örnek veri hiçbir dışa aktarmaya girmez ve gerçek veriyle karışmaz.

### Sıkı doğrulama ve hata durumları

- Gelecekteki manuel okumalar reddedilir; içe aktarılan gelecekteki satırlar "şimdiye kadar" dönemlerinin dışında kalabilir.
- Geçersiz JSON, kırpılmış `encrypted-backup`, yanlış uygulama kimliği veya bozuk okuma/profil verisi anlaşılır hata mesajı verir; mevcut veri değişmez.
- Depolama bozuksa uygulama çökmez; şerit gösterir ve mümkünse bellekte devam eder.

---

## Testler ve doğrulama

- **Tarayıcı:** [tests.html](https://erdalbirinci.github.io/SokeriPregnant/tests.html) sayfasını açın (veya yerel sunucuda `/tests.html`). Özet **39 passed, 0 failed** göstermelidir.
- **Node:** proje klasöründe `node js/tests.js` komutunu çalıştırın. Node 18+ yeterlidir; paket gerekmez.

Kapsam:

- Birim dönüşümü ve 18,016 katsayısı, görüntüleme yuvarlaması.
- EDD ve LMP'den 280 günlük gebelik yaşı, trimester sınır tarihleri (13w6d/14w0d ve 27w6d/28w0d), özel kurallar, doğum sonrası durum.
- Aralık profili doğrulama, yinelenen başlangıç tarihi kuralları, tarihe göre profil seçimi (geriye dönük en erken ve açık uçlu profiller).
- Boşluk sınırlama ile zaman ağırlıklı hedef aralık hesabı, eksik boşluklar, taşınan okumalar, şimdiye sınırlama, kaynak filtresi (yalnızca CGM / tümü), gece/gündüz pencereleri, kapsam yüzdesi ve uyarı düzeyi, yüzde yuvarlama.
- Yüzdelik interpolasyonu ve 30 dakikalık AGP kovaları.
- CSV ayrıştırma (BOM, CRLF, tırnak, ayırıcı, meta veri), ondalık virgül, makullük filtresi, zaman damgası biçimleri ve saat dilimi / 12 saat davranışı, Libre / Dexcom / CareLink düzen algılama, genel Türkçe başlıklı noktalı virgül CSV, tekrar içe aktarmada yinelenen ayıklama.
- `js/csv-fixtures.js` içindeki sentetik satıcı örnekleri: güncel 19 sütunlu LibreView (ABD 12 saat, Almanca/İspanyolca gün-önce noktalı virgül + ondalık virgül), 14 sütunlu Dexcom Clarity (ABD BOM/tırnaklı, Almanca mmol/L ve İspanyolca noktalı virgül), Medtronic CareLink (bölümlenmiş 780G `YYYY/MM/DD`, AB gün-önce mmol/L noktalı virgül, ABD 12 saat virgül).
- Dönem oluşturucu, haftalık gebelik istatistikleri ve Pazartesi başlangıçlı takvim matrisi.
- JSON yedek doğrulama: geçerli dosyalar, varsayılanlar ve hatalı uygulama kimliği / sürüm / okumalar / profiller / ayarların sıkı reddi.
- Şifreli JSON yedeği: WebCrypto gidiş-dönüş, yeni tuz/IV, yanlış parola ve kurcalama reddi, sıkı dış biçim doğrulaması, uygulama kilidi kaydının reddi ve `NO_CRYPTO` davranışı.
- Örnek veri boyutu / belirlenimlilik / içerik ve ayar normalizasyonu.

### Bu sürümde yapılan erişilebilirlik doğrulaması

- `node --check` tüm değişen betiklerde geçti.
- Node testleri: **39 geçti, 0 başarısız**. Headless Chrome test sayfası: **39 geçti, 0 başarısız**.
- Sentetik 100 noktalı günlük iz: tek tab durağı, Sol/Sağ/Home/End tuşları günü değiştirmeden çalışıyor, SVG özeti ve klavye ipucu doğru, görsel eksenler gizli, erişilebilirlik ağacında 100 nokta düğmesi var.
- Diyalog testi: Tab diyalog içinde kalıyor, Escape odak döndürüyor, yıkıcı onay Vazgeç'te başlıyor; haftalık grafik etiketleri ve sayı gizleme kipi doğrulandı.
- Sentetik 20.000 satırlık CSV: analiz başlangıç + 3 kilometre taşı; içe aktarma `Importing…` + 3 kilometre taşı + tam sonuç duyurdu; eşleştirme ilk alana, sonuç Done düğmesine odaklandı.
- **Doğrulanmadı:** gerçek ekran okuyucu (TalkBack / VoiceOver) ve fiziksel telefon davranışı. Cihazla yapılacak kontroller `DEVICE-QA.md` içinde (TOUCH-14) durur.

---

## Erişilebilirlik

- **Günlük iz:** grafik tek tab durağıdır; bir nokta `tabindex="0"`, diğerleri `-1`. Sol/Sağ oklarla okumalar arasında, Home/End ile ilk/son okumaya gidilir. Gün değiştirmek için Önceki gün / Sonraki gün düğmeleri veya tarih seçici kullanılır; grafik okları günü değiştirmez. Odaklanan nokta bir kez duyurulur; görsel detay kutusu ikinci bir canlı bölge değildir.
- **Grafik özetleri:** günlük iz ve haftalık grafik `role="group"` / anlamlı etiketler kullanır; görsel eksenler ve ızgara `aria-hidden` içindedir. Sayı gizleme açıkken grafik tek bir "sayılar gizli" etiketi kullanır ve etiketi tekrarlamaz.
- **CSV:** sihirbaz gövdesinde canlı bölge yoktur. Modal içindeki canlı bölge başlangıç, çeyrek kilometre taşları (25 / 50 / 75 yüzdesini ilk aşan rapor) ve sonucu duyurur; her satır partisi duyurulmaz. Eşleştirme ilk alana, sonuç Done düğmesine odaklanır.
- **Diyaloglar:** başlık odaklanabilir, `aria-modal="true"`, kalıcı kibar canlı bölge, Tab döngüsü, Escape ile kapatma ve açan öğeye odak dönüşü. Yıkıcı onayda başlangıç odağı Vazgeç'tir.
- **Diğer:** görünür odak, 44 px hedef boyutları, `prefers-reduced-motion`, büyük metin modu, açık/koyu tema, tablo alternatifleri.
- **Sınırlama:** gerçek ekran okuyucu ve telefon testleri henüz yapılmadı. Ekran okuyucu ile tam bir tur için `DEVICE-QA.md` TOUCH-14 maddesi kullanılmalıdır.

---

## Bilinen sınırlamalar

- **Tıbbi cihaz değildir; tavsiye, doz, tanı veya sonuç tahmini yoktur.** Yalnızca kullanıcının kendi aralığına göre glukozu görselleştirir.
- **Canlı sensör bağlantısı yoktur.** Veri CSV dışa aktarımından veya manuel girişten gelir. Bulut eşitleme, çoklu cihaz eşitleme ve sunucu yedeği yoktur.
- **GMI veya tahmini HbA1c hiç gösterilmez**, çünkü hamilelikte bu tahminler yanıltıcı olabilir.
- **CSV düzenleri değişir.** Satıcı biçimleri ve bölgesel ayarlar farklıdır; otomatik algılama en iyi çabadır ve eşleştirme adımı önizlemeyle kontrol edilmelidir. Tarama glukozu, kalibrasyon ve uyarılar varsayılan olarak atlanır; zaman damgası başına yalnızca bir glukoz değeri içe aktarılır.
- **Yalnızca glukoz izlenir.** Keton, tansiyon, insülin, yemek ve kilo yorumlanmaz veya saklanmaz.
- **Zaman ağırlıklı yüzdeler** boşluk sınırına ve veri kapsamına bağlıdır. Seyrek veri, uzun sensör boşlukları veya tek parmak ucu okuması çok az zaman üzerinden yüzde üretir ve dikkat uyarısını tetikler. Ortalama, SD ve CV okuma başına hesaplanır, zaman ağırlıklı değildir.
- **Kapsam** seçilen dönemdeki CGM okumalarının beklenen okumalara oranıdır; %100'e sınırlanır ve şimdiye kırpılır. Beklenen aralık otomatik veya 1/5/15 dakika seçilebilir. Klinik bir eşik değildir.
- **Saat dilimi / DST ve saat değişiklikleri:** dosya zaman damgaları UTC seçilmedikçe yerel saat olarak ayrıştırılır; DST geçişleri tarayıcının yerel kurallarını kullanır. DST'yi aşan yerel saatli CSV dışa aktarımları belirsiz olabilir. Gelecekteki manuel okumalar reddedilir; içe aktarılan gelecekteki satırlar "şimdiye kadar" dönemlerinin dışında kalabilir.
- **Örnek veri kurgusaldır** (cihaz saatine göre belirlenimli üretilir) ve asla dışa aktarmalara veya gerçek istatistiklere girmez. Etkinken gerçek okumalar gizlenir, ekleme/içe aktarma engellenir.
- **Uygulama kilidi** kararlı bir saldırgana, kötü amaçlı yazılıma, ele geçirilmiş tarayıcıya/cihaza, ekran görüntüsüne veya PIN'i bilen birine karşı tam koruma sağlamaz. PIN unutulursa kurtarma yoktur; sıfırlama veriyi siler. Düz JSON ve CSV şifresizdir; şifreli JSON yedeğini kullanın. Yedek parolası unutulursa kurtarılamaz ve dosyayı alan biri parolaları çevrimdışı deneyebilir. Otomatik kilit yalnızca uygulama çalışırken çalışır; arka plan sekmesi askıya alınırsa kilit bir sonraki kontrole kadar gecikebilir. Uygulama değiştirme gizlilik perdesi sayfa odağı kaybedince istenir; bazı telefonlar son uygulamalar küçük resmini perde çizilmeden yakalayabilir.
- **Yazdırma çıktısı** tarayıcı yazdırma motoruna ve kâğıt boyutuna bağlıdır; özet A4 dikey için tasarlanmıştır. Çok az verili grafikler yanıltıcı bantlar yerine nötr "yeterli okuma yok" mesajı gösterir. Bazı iOS sürümlerinde `window.print()` Ana Ekran uygulamasından yazdırma panelini açmayabilir; bu durumda masaüstü tarayıcıdan veya Safari'den yazdırın (veri depoları ayrıysa JSON dışa/içe aktarmayı kullanın).
- **Depolama:** IndexedDB tercih edilir, otomatik localStorage yedeği vardır. Gizli gezinme veya engellenen depolama yalnızca oturum boyunca bellekte çalışabilir. Tarayıcı verisini silmek her şeyi siler; sunucu kopyası yoktur.
- **iOS** PWA yükleme istemi göstermez; Safari → Paylaş → Ana Ekrana Ekle kullanın. Safari ve Ana Ekran uygulaması ayrı veri depoları tutabilir; sistem baskısı altında depolama silinebilir. Önce kurun ve verileri taşımak için JSON dışa/içe aktarmayı kullanın.
- **Tarayıcı desteği:** ES2017+, SVG, WebCrypto ve (worker içe aktarma için) Web Workers destekleyen güncel tarayıcılar. WebCrypto yoksa uygulama kilidi ve şifreli yedekler açık bir mesajla devre dışı kalır; Web Workers yoksa CSV içe aktarma donmak veya sessizce başarısız olmak yerine hata gösterir.
- **Altı dil desteklenir:** İngilizce (varsayılan), Türkçe, İspanyolca, Fransızca, Almanca ve Arapça. Çeviriler tıbbi güvenlik ve gizlilik notlarını korur; Arapça sağdan-sola düzeni destekler. Yeni bir metin eklenirse tüm dil dosyalarına eklenmelidir.
- **Erişilebilirlik:** gerçek ekran okuyucu ve fiziksel telefon turu henüz yapılmadı; ayrıntılar yukarıda ve `DEVICE-QA.md` içindedir.

---

## GitHub Pages yayını

Depo ve Pages yayını hazır:

- Depo: **https://github.com/ErdalBirinci/SokeriPregnant** (public)
- Uygulama: **https://erdalbirinci.github.io/SokeriPregnant/**
- Test sayfası: **https://erdalbirinci.github.io/SokeriPregnant/tests.html**

Bu proje statik dosyalardan oluşur; sunucu kodu, ortam değişkeni veya derleme komutu gerekmez.

### Kendi kopyanızı yayınlama

1. GitHub'da `SokeriPregnant` adında bir depo oluşturun.
2. Bu klasörün içeriğini depo köküne gönderin; `index.html`, `sw.js`, `manifest.json`, `icons/` ve `js/` üst seviyede olmalı.
3. Depoda **Settings → Pages → Build and deployment → Source: Deploy from a branch** seçin; `main` dalı ve `/ (root)` klasörünü seçip kaydedin.
4. Pages derlemesini bekleyin. Uygulama `https://<kullanıcı>.github.io/SokeriPregnant/` adresinde açılır.
5. HTTPS üzerinden açın. Göreli yollar alt klasör yayınını değişiklik olmadan destekler; servis çalışanı ve PWA kurulumu HTTPS gerektirir (GitHub Pages sağlar).
6. İlk yüklemeden sonra DevTools ağını kapatın (veya uçak moduna geçin) ve yenileyin; uygulama yine açılmalı. Dosyaları güncellediğinizde `sw.js` içindeki `VERSION` değerini artırın ki yeni önbellek eskisinin yerine geçsin; kullanıcılar bir yenileme isteyebilir.
7. `.nojekyll` dosyası Pages'in Jekyll derlemesini atlamasını sağlar; kök klasörde kalmalıdır.

> **Not:** `sw.js` şu anda `v1.1.0` sürümünü kullanır. Uygulama kabuğunda değişiklik yaparsanız `VERSION` değerini artırın ve `DEVICE-QA.md` OFF-07 adımını uygulayın.

---

## Manuel QA ve cihaz testleri

Fiziksel Android ve iPhone turu, cihazda yapılması gereken kontroller ve hata durumunda düzeltme adımları için [`DEVICE-QA.md`](DEVICE-QA.md) dosyasına bakın. `[D]` işaretli maddeler gerçek donanım gerektirir ve telefon üzerinde çalıştırılmamıştır.

Öne çıkan manuel kontroller:

- **Çevrimdışı mod:** ilk yüklemeden sonra ağı kapatıp yenileyin; tüm görünümler açılmalı. Service Workers ve Cache Storage'da tek `sokeripregnant-vX.Y.Z` önbelleği görünmeli.
- **Uygulama kilidi turu:** yedek indir, PIN belirle, kilitle, yanlış/doğru PIN dene, sayfayı yenile, otomatik kilidi test et. "Sayıları gizle" tüm grafik, özet ve listelerde değerleri maskelemeli.
- **CSV sihirbazı:** Libre, Dexcom, CareLink ve genel CSV örneklerini içe aktarın; meta veri, kayıt filtresi, önizleme durumları ve tekrar içe aktarmada yinelenen ayıklamayı kontrol edin. Büyük dosyada ilerleme duyuruları başlangıç + çeyrek kilometre taşları + sonuç olmalı; her partide duyuru olmamalı.
- **Veri ve yedekler:** istatistik CSV, düz JSON, şifreli JSON yedeği dışa/içe aktarma; yanlış parola, bozuk dosya, birleştirme/değiştirme, iki adımlı silme ve örnek verinin dışa aktarılmadığını doğrulama.
- **Günlük iz:** tek tab durağı, ok tuşları, Home/End, gün düğmeleri ve dokunmatik kaydırma; odaklanan noktanın bir kez duyurulması.
- **Erişilebilirlik:** diyaloglarda odak tuzağı, Escape, odak dönüşü, yıkıcı onayda Vazgeç odağı; büyük metin, %200 yakınlaştırma, azaltılmış hareket ve koyu tema.
- **Gizlilik:** çerez yok, harici istek yok, CSP konsolu temiz, ağ sekmesinde yalnızca aynı kaynak statik dosyalar.

---

## Katkı ve geri bildirim

Bu proje yalnızca statik dosyalardan oluşur; bir değişiklikten sonra en azından `node js/tests.js` ve `tests.html` sayfasını çalıştırın. Tıbbi güvenlik ve gizlilik kurallarını zayıflatmayın:

- Tıbbi tavsiye, doz, tanı, sonuç tahmini veya "iyi/kötü" yorumu eklemeyin.
- Hedef değer önermeyin veya önceden doldurmayın.
- Harici ağ isteği, analitik, çerez veya CDN eklemeyin; CSP `connect-src 'none'` korunmalı.
- Zorunlu uyarı ve gizlilik notlarını kaldırmayın.

Hata bildirimi veya öneri için GitHub deposunda bir issue açabilirsiniz.

---

<p align="center">
  <strong>SokeriPregnant tıbbi tavsiye vermez. Bakım ekibinizin planına her zaman uyun.</strong><br>
  <em>Bu sayılar hakkında bakım ekibinizle konuşun.</em>
</p>
