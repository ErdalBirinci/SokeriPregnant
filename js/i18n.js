/* SokeriPregnant i18n: all display strings, number, date and glucose formatting. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(null);
  else { root.Sokeri = root.Sokeri || {}; root.Sokeri.i18n = factory(root.Sokeri.i18nExtra || {}); }
})(typeof globalThis !== 'undefined' ? globalThis : this, function (extra) {
  'use strict';

  const TR = {
    'app.name': 'SokeriPregnant',
    'app.tagline': 'Gebelikte tip 1 diyabet için kişisel glukoz görüntüleme',
    'common.save': 'Kaydet', 'common.cancel': 'Vazgeç', 'common.close': 'Kapat', 'common.edit': 'Düzenle',
    'common.delete': 'Sil', 'common.back': 'Geri', 'common.next': 'İleri', 'common.done': 'Tamam',
    'common.add': 'Ekle', 'common.remove': 'Kaldır', 'common.confirm': 'Onayla', 'common.today': 'Bugün',
    'common.optional': 'isteğe bağlı', 'common.none': 'Yok', 'common.loading': 'Yükleniyor…',
    'common.showTable': 'Veri tablosunu göster', 'common.viewDataTable': 'Veri tablosu', 'common.hiddenValue': '•••',
    'common.dismiss': 'Kapat', 'common.unknown': 'Bilinmiyor', 'common.yes': 'Evet', 'common.no': 'Hayır',
    'common.approxNote': 'Yaklaşıktır; tarihlendirme için bakım ekibinizin verdiği tarih önceliklidir.',
    'common.saving': 'Kaydediliyor…', 'common.saved': 'Kaydedildi.', 'common.minutesShort': '{n} dakika',

    'nav.label': 'Ana menü', 'nav.home': 'Özet', 'nav.trace': 'Günlük iz', 'nav.agp': 'Ambulatuvar profil (AGP)',
    'nav.calendar': 'Takvim', 'nav.weeks': 'Haftalık gebelik haftaları', 'nav.compare': 'İki dönemi karşılaştır',
    'nav.summary': 'Randevu özeti', 'nav.data': 'Veriler', 'nav.settings': 'Ayarlar', 'nav.urgent': 'Acil belirtileriniz mi var?',
    'nav.privacyNote': 'Verileriniz bu cihazda kalır.', 'nav.menu': 'Menü', 'nav.closeMenu': 'Menüyü kapat',
    'header.hideNumbers': 'Sayıları gizle', 'header.showNumbers': 'Sayıları göster', 'header.hiddenPill': 'Sayılar gizli',
    'skip.link': 'İçeriğe geç',

    'urgent.title': 'Acil belirtiler', 'urgent.body': 'Kendinizi iyi hissetmiyorsanız veya acil belirtileriniz varsa, hemen acil durum hattını ({number}) veya bakım ekibinizi arayın.',
    'urgent.call': '{number} numarasını ara', 'urgent.note': 'SokeriPregnant belirtilerinizi değerlendiremez ve tıbbi tavsiye veremez. Bu uygulama acil durum hizmeti değildir.',
    'urgent.q': 'Acil belirtileriniz mi var?', 'urgent.noteNumber': 'Acil numarayı Ayarlar’dan değiştirebilirsiniz.',

    'gate.onboard.title': 'SokeriPregnant’a hoş geldiniz',
    'gate.onboard.lede': 'Gebelikte glukoz verilerinizi kendi hedef aralığınıza göre görmenize yardımcı olan sakin bir görüntüleme aracı.',
    'gate.onboard.p1t': 'Eğitim ve görüntüleme aracıdır', 'gate.onboard.p1b': 'Tıbbi cihaz değildir, tıbbi tavsiye vermez ve insülin dozu hesaplamaz. Her zaman bakım ekibinizin tedavi planına uyun.',
    'gate.onboard.p2t': 'Verileriniz cihazınızdan çıkmaz', 'gate.onboard.p2b': 'Hesap yoktur, sunucu yoktur, reklam yoktur. Adınız veya e-postanız istenmez. Tüm veriler bu cihazda işlenir ve saklanır.',
    'gate.onboard.p3t': 'Hedef aralığı siz girersiniz', 'gate.onboard.p3b': 'Uygulama hedef değer önermez. Bakım ekibinizin size verdiği aralığı kendiniz girersiniz.',
    'gate.onboard.accept': 'Anladım, devam et', 'gate.onboard.lang': 'Dil', 'gate.onboard.urgent': 'Acil belirtileriniz mi var?',
    'gate.onboard.privacyMore': 'Gizlilik: SokeriPregnant hiçbir veriyi hiçbir yere göndermez. Tarayıcınızın izin verdiği ölçüde cihazınızda saklar. İsteğe bağlı uygulama kilidi, verilerinizi cihazda şifreler.',

    'gate.lock.title': 'SokeriPregnant kilitli', 'gate.lock.lede': 'Verilerinizi açmak için PIN veya parolanızı girin.',
    'gate.lock.label': 'PIN veya parola', 'gate.lock.unlock': 'Kilidi aç', 'gate.lock.busy': 'Kontrol ediliyor…',
    'gate.lock.wrong': 'Kilit açılamadı. PIN veya parolanızı kontrol edin.', 'gate.lock.corrupt': 'Şifreli veriler okunamadı. Veriler zarar görmüş olabilir.',
    'gate.lock.forgot': 'PIN veya parolamı unuttum', 'gate.lock.forgotNote': 'PIN veya parola hatırlanamaz. Unutulursa şifreli veriler kurtarılamaz. Bu koruma, paylaşılan veya kaybolmuş bir telefonda başkalarının göz atmasına karşı korur; kararlı bir saldırgana karşı tam güvenlik sağlamaz.',
    'gate.lock.reset': 'Tüm verileri sil ve uygulamayı sıfırla', 'gate.lock.resetConfirm': 'Bu işlem şifreli verileri kalıcı olarak siler ve geri alınamaz. Devam edilsin mi?',
    'gate.lock.resetDone': 'Veriler silindi. Uygulama sıfırlandı.', 'gate.lock.urgent': 'Acil belirtileriniz mi var?',
    'gate.lock.noCrypto': 'Bu tarayıcıda güvenli şifreleme kullanılamıyor. Kilit açılamıyor.',

    'band.below': 'Hedefin altında', 'band.inRange': 'Hedef aralıkta', 'band.above': 'Hedefin üstünde',
    'band.veryLow': 'Çok düşük', 'band.low': 'Hedefin altında', 'band.high': 'Hedefin üstünde', 'band.veryHigh': 'Çok yüksek',
    'range.enterCta': 'Hedef aralığımı gireyim', 'range.requiredTitle': 'Aralık istatistikleri için kendi hedef aralığınız gerekir',
    'range.requiredBody': 'Bakım ekibinizin size verdiği aralığı girin. SokeriPregnant hedef değer önermez. Aralık girmeden ham verilerinizi günlük izde ve AGP’de görebilirsiniz.',
    'range.rawNote': 'Henüz bir hedef aralık girmediniz. Aralık yüzdeleri ve renkli aralık dağılımı için kendi aralığınızı girin. Ham okumaları Günlük iz ve AGP grafiklerinde görebilirsiniz.',
    'range.noneYet': 'Henüz hedef aralığı yok', 'range.sample': 'Örnek aralık (kurgusal)', 'range.inUse': 'Kullanılan aralık',
    'range.yourRange': 'Aralığınız: {low}–{high} {unit}', 'range.multi': 'Bu dönemde kullanılan aralıklar',
    'range.multiNote': 'Her okuma, kendi tarihinde geçerli olan aralıkla değerlendirilir.', 'range.noRange': 'Aralık girilmedi',
    'range.profileFallback': 'Aralık profili',
    'profile.new': 'Yeni aralık profili', 'profile.edit': 'Aralık profilini düzenle', 'profile.name': 'Profil adı',
    'profile.namePh': 'Örnek: Bakım ekibimin aralığı', 'profile.startDate': 'Başlangıç tarihi (isteğe bağlı)',
    'profile.startHint': 'Bu tarihten itibaren geçerli olur. Boş bırakılırsa en baştan geçerli olur. Yalnızca bir profilin başlangıç tarihi boş olabilir.',
    'profile.thresholdsTitle': 'Eşik değerleri ({unit})', 'profile.veryLow': 'Çok düşük eşiği', 'profile.low': 'Düşük eşiği',
    'profile.targetLow': 'Hedef alt sınır', 'profile.targetHigh': 'Hedef üst sınır', 'profile.high': 'Yüksek eşiği',
    'profile.veryHigh': 'Çok yüksek eşiği', 'profile.unitNote': 'Değerleri bakım ekibinizin kullandığı birimle girin: {unit}.',
    'profile.enterRangeNote': 'Bakım ekibinizin size verdiği aralığı girin. SokeriPregnant hedef değerler önermez.',
    'profile.optionalHint': 'İsteğe bağlı. Boş bırakırsanız tüm alt veya üst bölüm tek parça gösterilir.',
    'profile.deleteConfirm': '“{name}” profili silinsin mi? Veriler silinmez; istatistikler kalan profillere göre hesaplanır.',
    'profile.noProfiles': 'Henüz kayıtlı aralık profili yok.', 'profile.openEnded': 'Başlangıç tarihi yok (en baştan geçerli)',
    'profile.startFrom': '{date} tarihinden itibaren', 'profile.invalid': 'Profil kaydedilemedi. İşaretli alanları kontrol edin.',
    'profile.err.generic': 'Profil bilgileri okunamadı.', 'profile.err.name': 'Profil için kısa bir ad girin (en fazla 60 karakter).',
    'profile.err.required': 'Tüm zorunlu eşikler için bir sayı girin.', 'profile.err.bounds': 'Eşik değerleri 20–600 mg/dL (yaklaşık 1,1–33,3 mmol/L) aralığında olmalı.',
    'profile.err.targetOrder': 'Hedef alt sınır, hedef üst sınırdan küçük olmalı.', 'profile.err.lowOrder': 'Düşük eşiği, hedef alt sınırdan büyük olamaz.',
    'profile.err.highOrder': 'Yüksek eşiği, hedef üst sınırdan küçük olamaz.', 'profile.err.vlowOrder': 'Çok düşük eşiği, düşük eşiğinden küçük olmalı.',
    'profile.err.vhighOrder': 'Çok yüksek eşiği, yüksek eşiğinden büyük olmalı.', 'profile.err.order': 'Eşikler küçükten büyüğe sıralanmalı.',
    'profile.err.startDate': 'Geçerli bir başlangıç tarihi girin veya alanı boş bırakın.', 'profile.err.startDup': 'İki profilin başlangıç tarihi aynı olamaz. Yalnızca bir profilin başlangıç tarihi boş olabilir.',

    'period.label': 'Dönem', 'period.last7': 'Son 7 gün', 'period.last14': 'Son 14 gün', 'period.last30': 'Son 30 gün',
    'period.gestWeek': 'Belirli bir gebelik haftası', 'period.trimester': 'Trimester', 'period.pregnancy': 'Tüm gebelik', 'period.custom': 'Özel tarih aralığı',
    'period.weekLabel': 'Gebelik haftası', 'period.weekOption': '{week}. hafta ({from} – {to})', 'period.tri1': '1. trimester', 'period.tri2': '2. trimester', 'period.tri3': '3. trimester',
    'period.start': 'Başlangıç', 'period.end': 'Bitiş', 'period.profileMode': 'Aralık profili', 'period.byDate': 'Okuma tarihine göre (varsayılan)',
    'period.range': '{from} – {to}', 'period.label.gestWeek': 'Gebelik haftası {week}', 'period.label.trimester': '{n}. trimester', 'period.label.pregnancy': 'Tüm gebelik', 'period.label.custom': 'Özel dönem',
    'period.invalid.needDating': 'Bu dönem için tahmini doğum tarihi (EDD) veya son adet tarihinin ilk günü (LMP) gerekir.',
    'period.invalid.outsidePregnancy': 'Bu dönem, girdiğiniz doğum tarihinden sonraya düşüyor.', 'period.invalid.badCustom': 'Başlangıç ve bitiş tarihlerini seçin. Başlangıç, bitişten sonra olamaz.',
    'period.invalid.badPeriod': 'Bu dönem kullanılamıyor.', 'period.effectiveNote': 'Hesaplamaya bugüne kadarki veriler dahil edilir.',
    'period.goTimeline': 'Tarihlendirmeyi ayarla',

    'timeline.mode': 'Gebelik durumu', 'timeline.mode.planning': 'Gebe değilim / planlıyorum', 'timeline.mode.pregnant': 'Gebe',
    'timeline.method': 'Tarihlendirme yöntemi', 'timeline.method.edd': 'Tahmini doğum tarihi (EDD)', 'timeline.method.lmp': 'Son adet tarihinin ilk günü (LMP)',
    'timeline.datingDate.edd': 'Tahmini doğum tarihi', 'timeline.datingDate.lmp': 'Son adet tarihinin ilk günü',
    'timeline.deliveryDate': 'Doğum tarihi (isteğe bağlı)', 'timeline.datingHint': 'Standart 280 günlük hesaplama kullanılır: EDD = LMP + 280 gün.',
    'timeline.deliveryHint': 'Doğum tarihinden sonraki günlerde gebelik haftası etiketi gösterilmez; doğum günü grafiklerde işaretlenir.',
    'timeline.approxNote': 'Gebelik yaşı yaklaşıktır; bakım ekibinizin tarihlendirmesi önceliklidir.', 'timeline.approxShort': 'yaklaşık; bakım ekibinizin tarihlendirmesi önceliklidir',
    'timeline.datingResult': 'Hesaplanan: EDD {edd} · LMP {lmp}', 'timeline.gaShort': '{w}h {d}g', 'timeline.gaLong': '{w} hafta {d} gün',
    'timeline.trimester': '{n}. trimester', 'timeline.chip.pregnant': 'Yaklaşık {ga} · {tri}', 'timeline.chip.postpartum': 'Doğum sonrası',
    'timeline.chip.before': 'Gebelik tarihlendirmesi başlamadan önce', 'timeline.chip.planning': 'Gebelik tarihlendirmesi yok',
    'timeline.status.none': 'Gebelik tarihlendirmesi girilmedi', 'timeline.current': 'Şu an: yaklaşık {ga} · {tri}',
    'timeline.saved': 'Gebelik bilgileri kaydedildi.', 'timeline.needTitle': 'Gebelik tarihlendirmesi gerekli',
    'timeline.needBody': 'Gebelik haftasına göre görünümler için Ayarlar’dan tahmini doğum tarihinizi veya LMP’nizi girin.',
    'timeline.conventionTitle': 'Trimester sınırları (kullanılan gelenek)', 'timeline.conventionUsed': 'Kullanılan gelenek: 1. trimester {first} tarihine kadar, 2. trimester {second} tarihine kadar, 3. trimester sonrası.',
    'timeline.conventionFirst': '1. trimesterin son günü', 'timeline.conventionSecond': '2. trimesterin son günü',
    'timeline.conventionHint': 'Biçim: hafta + gün, örneğin 13w6d. Yalnızca bir yorumdur; bakım ekibiniz farklı sınırlar kullanabilir.',
    'timeline.deliveryMarker': 'Doğum tarihi', 'timeline.firstTrimester': '1. trimester', 'timeline.secondTrimester': '2. trimester', 'timeline.thirdTrimester': '3. trimester',
    'timeline.planningNote': 'Gebelik tarihlendirmesi girilmedi. Takvim görünümleri çalışır; gebelik haftası görünümleri için tarihlendirme gerekir.',
    'timeline.realHiddenBySample': 'Örnek veri yüklüyken gebelik görünümleri örnek tarihlendirmeyi kullanır. Gerçek tarihlendirmeniz burada saklanır ve örnek veri kaldırılınca yeniden kullanılır.',
    'timeline.err.datingMissing': 'Gebe modunda bir tarih girin veya “Gebe değilim / planlıyorum” seçeneğini seçin.', 'timeline.err.dateInvalid': 'Geçerli bir tarih girin.',
    'timeline.err.deliveryBeforeLmp': 'Doğum tarihi, gebeliğin başlangıcından önce olamaz.',
    'home.title': 'Özet', 'home.lede': 'Seçtiğiniz dönemde glukoz okumalarınızın sade bir özeti.',
    'home.sampleBanner': 'Örnek veri yüklü. Grafikler yalnızca kurgusal örnek verileri gösterir; gerçek okumalarınız bu sırada gizlenir.',
    'home.sampleRemove': 'Örnek veriyi kaldır', 'stat.teamNote': 'Bu sayılar hakkında bakım ekibinizle konuşun.',
    'home.empty.title': 'Başlamak için veri ekleyin', 'home.empty.body': 'Sensörünüzden bir CSV içe aktarın, elle bir okuma ekleyin veya tüm grafikleri görmek için örnek veriyi yükleyin.',
    'home.start.import': 'CSV içe aktar', 'home.start.manual': 'Elle okuma ekle', 'home.start.sample': 'Örnek veriyi yükle',
    'home.noData.title': 'Bu dönemde okuma yok', 'home.noData.body': 'Başka bir dönem seçin, CSV içe aktarın veya elle okuma ekleyin.',
    'home.notEnough': 'Bu dönemde zamanın aralıklara göre nasıl dağıldığını hesaplamak için yeterli CGM verisi yok. Ham okumaları Günlük iz ve AGP grafiklerinde görebilirsiniz.',
    'home.rawMetricsTitle': 'Ham okuma özeti', 'home.rawMetricsBody': 'Bunlar aralık yüzdesi değildir; yalnızca okumalarınızın basit özetidir.',
    'home.aboutTitle': 'Bu sayılar hakkında', 'home.aboutBody': 'Aralık yüzdeleri zaman ağırlıklıdır: her okuma, bir sonraki okumaya kadar geçen süreyle sayılır. {gap} dakikadan uzun boşluklar eksik veri sayılır ve hiçbir aralığa dahil edilmez. Ortalama, standart sapma ve CV okuma başına hesaplanır. Kapsam, dönemde beklenen CGM okumalarının yüzdesidir.',
    'home.splitTitle': 'Gece / gündüz', 'home.overnightTitle': 'Gece ({start}–{end})', 'home.daytimeTitle': 'Gündüz', 'home.splitNote': 'Okumalar yerel saate göre ikiye ayrılır. Gece penceresi Ayarlar’dan değiştirilebilir.', 'home.noTime': 'Yeterli veri yok',
    'home.openTrace': 'Günlük izi aç', 'home.openAgp': 'AGP grafiğini aç', 'home.openSummary': 'Randevu özetini aç', 'home.changePeriod': 'Dönemi değiştir',
    'home.dataMode.noteCgm': 'Aralık istatistikleri yalnızca CGM okumalarını kullanır. Parmak ucu okumaları günlük izde işaretli görünür.', 'home.dataMode.noteAll': 'Aralık istatistikleri CGM ve elle girilen okumaları birlikte kullanır.',
    'home.sampleLoadedToast': 'Kurgusal örnek veri yüklendi. Grafikler yalnızca örnek veriyi gösteriyor.',

    'metric.mean': 'Ortalama glukoz', 'metric.sd': 'Standart sapma', 'metric.cv': 'Değişkenlik katsayısı (CV)', 'metric.minMax': 'En düşük – en yüksek', 'metric.readings': 'Okuma sayısı', 'metric.cgmReadings': 'CGM okuması', 'metric.coverage': 'CGM kapsamı', 'metric.expected': 'Beklenen ölçüm aralığı', 'metric.everyMin': '{min} dakikada bir', 'metric.coverageHint': 'Dönemde beklenen CGM okumalarının yüzdesi', 'metric.expectedCount': '{n} okuma bekleniyordu', 'metric.covered': 'Kapsanan süre', 'metric.notAvailable': '–',
    'caution.lowCoverage': 'Bu dönemde az okuma var. Dikkatle yorumlayın.',

    'trace.title': 'Günlük iz', 'trace.lede': 'Bir günün glukoz eğrisi, hedef bandı ve elle girilen işaretler.',
    'trace.prev': 'Önceki gün', 'trace.next': 'Sonraki gün', 'trace.dateLabel': 'Gün', 'trace.today': 'Bugün', 'trace.latest': 'Son okuma günü',
    'trace.noData.title': 'Bu gün için okuma yok', 'trace.noData.body': 'Başka bir gün seçin, elle okuma ekleyin veya CSV içe aktarın.', 'trace.noData.ctaImport': 'CSV içe aktar', 'trace.noData.ctaManual': 'Elle okuma ekle',
    'trace.cgmCount': '{n} CGM okuması', 'trace.fingerCount': '{n} parmak ucu okuması', 'trace.otherCount': '{n} diğer elle okuma',
    'trace.pointHint': 'Değerini ve saatini görmek için bir noktaya dokunun veya odaklanın.', 'trace.pointAria': '{time}, {value}, {source}', 'trace.pointSource': 'Kaynak: {source}',
    'trace.legendTarget': 'Hedef bant ({low}–{high} {unit})', 'trace.legendLow': 'Düşük eşiği ({v} {unit})', 'trace.legendHigh': 'Yüksek eşiği ({v} {unit})', 'trace.legendVeryLow': 'Çok düşük eşiği ({v} {unit})', 'trace.legendVeryHigh': 'Çok yüksek eşiği ({v} {unit})', 'trace.legendFinger': 'Parmak ucu okuması', 'trace.legendOther': 'Diğer elle okuma', 'trace.legendCgm': 'CGM eğrisi',
    'trace.tableTitle': 'Günün okumaları', 'trace.tableTime': 'Saat', 'trace.tableValue': 'Glukoz', 'trace.tableSource': 'Kaynak', 'trace.tableNote': 'Günlük iz tüm okumaları gösterir. İstatistiklere hangi kaynakların katılacağı Ayarlar’daki “İstatistiklerde kullanılacak okumalar” seçeneğine bağlıdır.',
    'trace.summaryDay': '{count} okuma · ortalama {mean} · en düşük–en yüksek {min}–{max} {unit}', 'trace.swipeHint': 'Okumalar arasında sol ve sağ ok tuşlarıyla gezinin. Home ve End ilk ve son okumaya gider. Günü değiştirmek için Önceki gün ve Sonraki gün düğmelerini kullanın veya dokunmatik ekranda grafiği yatay kaydırın.',
    'trace.noCgmLine': 'Bu günde CGM okuması yok; varsa elle girilen okumalar işaretli olarak gösterilir.',
    'trace.profileDay': 'Bu gün için aralık: {name} · {low}–{high} {unit}', 'trace.noProfileDay': 'Bu gün için hedef aralık girilmedi; bant ve eşik çizgileri gösterilmiyor.',

    'agp.title': 'Ambulatuvar glukoz profili (AGP)', 'agp.lede': 'Seçtiğiniz dönemde günün saatlerine göre glukoz dağılımı.',
    'agp.noData.title': 'Bu dönemde AGP için okuma yok', 'agp.noData.body': 'Başka bir dönem seçin veya veri ekleyin.',
    'agp.rawNote': 'Henüz hedef aralık girilmedi. AGP yüzdelik bantları hedef bant olmadan gösteriliyor.',
    'agp.legend.p10_90': '10.–90. yüzdelik', 'agp.legend.p25_75': '25.–75. yüzdelik', 'agp.legend.median': 'Medyan', 'agp.legend.target': 'Hedef bant',
    'agp.targetBand': 'Hedef bant: {name} · {low}–{high} {unit}', 'agp.targetBandNone': 'Hedef aralık girilmedi; yalnızca yüzdelik bantlar gösteriliyor.',
    'agp.summary': '{count} okuma, {bins} zaman penceresi. Genel medyan {median} {unit}; 25.–75. yüzdelikler {p25}–{p75} {unit}.',
    'agp.bandNote': 'Bantlar en az 3 okuma içeren 30 dakikalık pencereler için çizilir. Daha seyrek pencereler tabloda listelenir.', 'agp.noBands': 'Bant çizmek için yeterli okuma yok; tabloya bakın.',
    'agp.tableTitle': 'AGP veri tablosu', 'agp.tableWindow': 'Saat aralığı', 'agp.tableN': 'Okuma', 'agp.tableP10': '10. yüzdelik', 'agp.tableP25': '25. yüzdelik', 'agp.tableP50': 'Medyan', 'agp.tableP75': '75. yüzdelik', 'agp.tableP85': '85. yüzdelik', 'agp.tableP90': '90. yüzdelik', 'agp.tableEmpty': 'Tabloda gösterilecek okuma yok.',
    'agp.needMore': 'En az 3 okuma içeren pencere sayısı: {n}.', 'agp.xAxis': 'Günün saati', 'agp.yAxis': 'Glukoz ({unit})', 'agp.periodNote': 'AGP, seçili dönemdeki tüm uygun okumaları günün 30 dakikalık dilimlerine yerleştirir.',

    'calendar.title': 'Takvim ısı haritası', 'calendar.lede': 'Her gün, o gün hedef aralıkta geçirilen zamanın yüzdesine göre renklenir. Bir güne dokunarak günlük izi açın.',
    'calendar.prevMonth': 'Önceki ay', 'calendar.nextMonth': 'Sonraki ay', 'calendar.today': 'Bu ay', 'calendar.legendTitle': 'Renk ve desen açıklaması', 'calendar.legend.noData': 'CGM verisi yok', 'calendar.legend.some': 'Okuma var, yüzde hesaplamak için yeterli değil', 'calendar.legend.b0': 'Hedef aralıkta %0 – <%25', 'calendar.legend.b1': 'Hedef aralıkta %25 – <%50', 'calendar.legend.b2': 'Hedef aralıkta %50 – <%75', 'calendar.legend.b3': 'Hedef aralıkta %75 – %100',
    'calendar.legendNote': 'Yüzdeler her hücrede yazılıdır ve desenler renge eşlik eder; renk tek başına anlam taşımaz. Hücrelerdeki yüzde yalnızca hedef aralıkta geçen zamanı gösterir.',
    'calendar.cell': '{date}: hedef aralıkta {inRange}, hedefin altında {below}, hedefin üstünde {above}. Günlük izi açmak için seçin.', 'calendar.cellNoData': '{date}: aralık istatistiği için CGM verisi yok. Günlük izi açmak için seçin.', 'calendar.cellSome': '{date}: okuma var, hedef aralıkta geçirilen süre istatistiği için yeterli değil. Günlük izi açmak için seçin.', 'calendar.cellFuture': '{date}: henüz gelmemiş gün.',
    'calendar.delivery': 'Doğum tarihi', 'calendar.deliveryShort': 'Doğum', 'calendar.todayMark': 'Bugün', 'calendar.someText': 'Veri az', 'calendar.tableTitle': 'Günlük değerler tablosu', 'calendar.tableDate': 'Tarih', 'calendar.tableIn': 'Hedef aralıkta', 'calendar.tableBelow': 'Hedefin altında', 'calendar.tableAbove': 'Hedefin üstünde', 'calendar.tableReadings': 'Okuma', 'calendar.tableEmpty': 'Bu ay için okuma yok.', 'calendar.tableSome': 'Yeterli değil',
    'calendar.rangeCell': '{v} hedef aralıkta', 'calendar.futureNote': 'Gelecek günler için istatistik gösterilmez.',

    'weeks.title': 'Gebelik haftalarına göre haftalık çubuklar', 'weeks.lede': 'Her çubuk bir gebelik haftasıdır ve o haftada hedef aralıkta, altında ve üstünde geçen zamanı gösterir.',
    'weeks.noData.title': 'Bu dönemde gebelik haftası verisi yok', 'weeks.noData.body': 'Gebelik tarihlendirmenizi kontrol edin veya başka bir dönem seçin.',
    'weeks.summary': '{count} gebelik haftası gösteriliyor. Çubuklar hedef aralıkta, altında ve üstünde geçen zamanı gösterir.', 'weeks.conventionNote': 'Trimester ayırıcıları kullanılan geleneğe göre çizilir: 1. trimester {first} tarihine kadar, 2. trimester {second} tarihine kadar.',
    'weeks.tableTitle': 'Haftalık değerler tablosu', 'weeks.tableWeek': 'Gebelik haftası', 'weeks.tableTrimester': 'Trimester', 'weeks.tableIn': 'Hedef aralıkta', 'weeks.tableBelow': 'Hedefin altında', 'weeks.tableAbove': 'Hedefin üstünde', 'weeks.tableCoverage': 'Kapsam', 'weeks.tableReadings': 'Okuma', 'weeks.tableEmpty': 'Bu dönemde gösterilecek gebelik haftası yok.', 'weeks.noTime': 'Yeterli veri yok', 'weeks.weekLabel': 'Hafta {week}', 'weeks.yAxis': 'Zaman (%)', 'weeks.xAxis': 'Gebelik haftası', 'weeks.notEnoughWeek': 'Yeterli veri yok',
    'weeks.tableNote': 'Bir haftanın yalnızca seçili döneme ve bugüne kadar olan bölümü hesaplanır. Kapsam, o hafta için beklenen CGM okumalarının yüzdesidir.',

    'compare.title': 'İki dönemi karşılaştır', 'compare.lede': 'İki dönemi yan yana koyun. Farklar yalnızca sayı olarak gösterilir; olumlu ya da olumsuz bir yargı içermez.',
    'compare.periodA': 'A dönemi', 'compare.periodB': 'B dönemi', 'compare.metric': 'Ölçüm', 'compare.valueA': 'A', 'compare.valueB': 'B', 'compare.deltaTitle': 'Fark (A − B)', 'compare.inRange': 'Hedef aralıkta', 'compare.below': 'Hedefin altında', 'compare.above': 'Hedefin üstünde', 'compare.mean': 'Ortalama glukoz', 'compare.cv': 'CV', 'compare.readings': 'Okuma sayısı', 'compare.coverage': 'CGM kapsamı', 'compare.pp': 'puan', 'compare.diffPp': '{diff} puan', 'compare.diffGlucose': '{diff} {unit}', 'compare.noJudge': 'Bu görünüm sayıları yan yana koyar; “iyi”, “kötü”, “başarılı” gibi değerlendirme sözcükleri kullanmaz.', 'compare.chartTitle': 'Aralık dağılımı', 'compare.tableTitle': 'Karşılaştırma tablosu', 'compare.periodSummary': '{period}: hedef aralıkta {inRange}, hedefin altında {below}, hedefin üstünde {above}.', 'compare.noDataA': 'A döneminde okuma yok.', 'compare.noDataB': 'B döneminde okuma yok.', 'compare.cautionA': 'A dönemi: az okuma var. Dikkatle yorumlayın.', 'compare.cautionB': 'B dönemi: az okuma var. Dikkatle yorumlayın.', 'compare.chartAria': 'İki dönemin aralık dağılımı. A: {a}. B: {b}.', 'compare.noTime': 'Yeterli veri yok',
    'compare.last7': 'Son 7 gün', 'compare.prev7': 'Önceki 7 gün', 'compare.last14': 'Son 14 gün', 'compare.prev14': 'Önceki 14 gün', 'compare.last30': 'Son 30 gün', 'compare.prev30': 'Önceki 30 gün',

    'summary.title': 'Randevu özeti', 'summary.lede': 'Randevunuza götürmek için tek sayfalık, yazdırılabilir bir özet. Bu cihazda oluşturulur.', 'summary.print': 'Yazdır / PDF kaydet',
    'summary.questionsTitle': 'Bakım ekibime sorularım', 'summary.questionsHint': 'Bu notlar yalnızca cihazınızda saklanır ve özete eklenir.', 'summary.questionsPh': 'Örneğin: Gece okumaları hakkında ne sormalıyım?',
    'summary.footer': 'SokeriPregnant tarafından yerel olarak oluşturuldu. Tıbbi tavsiye değildir.', 'summary.generatedOn': 'Oluşturulma: {date}',
    'summary.sampleWatermark': 'ÖRNEK VERİ — KURGUSAL', 'summary.periodLabel': 'Dönem', 'summary.rangeTitle': 'Kullanılan hedef aralık(lar)', 'summary.statsTitle': 'Dönem özeti', 'summary.agpTitle': 'Ambulatuvar glukoz profili (AGP)', 'summary.weeksTitle': 'Gebelik haftalarına göre hedef aralıkta geçen süre',
    'summary.questionsPrint': 'Bakım ekibime sorularım', 'summary.noQuestions': '(Not eklenmedi.)', 'summary.noRange': 'Hedef aralık girilmedi. Aralık yüzdeleri ve haftalık çubuklar bu özetin dışında bırakıldı; AGP yüzdelik bantları gösterilir.', 'summary.rangeByDate': 'Okumalar, her tarihte geçerli olan aralıkla değerlendirilir.', 'summary.rangeForced': 'Tüm dönem için seçilen aralık kullanılır: {name}.',
    'summary.noWeeks': 'Bu dönem için gebelik haftası verisi yok.', 'summary.agpNoData': 'Bu dönemde AGP için okuma yok.', 'summary.rangeLine': '{low}–{high} {unit} · çok düşük {vlow} · düşük eşiği {lowT} · yüksek eşiği {highT} · çok yüksek {vhigh}', 'summary.rangeLineNoExtras': '{low}–{high} {unit} · düşük eşiği {lowT} · yüksek eşiği {highT}', 'summary.rangeNone': 'isteğe bağlı eşik girilmedi', 'summary.profileLine': '{name}: {range}', 'summary.lineReadings': 'Okuma sayısı: {n} ({mode})', 'summary.lineCoverage': 'CGM kapsamı: {coverage} · {cgm} CGM okuması · beklenen ölçüm aralığı {min} dk', 'summary.lineTeam': 'Bu sayılar hakkında bakım ekibinizle konuşun.',
    'data.title': 'Veriler', 'data.lede': 'CSV içe aktarın, elle okuma ekleyin ve kayıtlarınızı yönetin. Her şey bu cihazda kalır.',
    'data.sampleBlocksAdd': 'Örnek veri yüklüyken yeni okuma eklenemez veya içe aktarılamaz. Önce örnek veriyi kaldırın; gerçek verileriniz etkilenmez.',
    'data.importTitle': 'Cihazınızdan CSV içe aktar', 'data.importBody': 'FreeStyle Libre, Dexcom Clarity, Medtronic CareLink veya genel bir CSV dosyası seçin. Dosya cihazınızdan çıkmaz. Sütunları eşleştirme adımında kontrol edebilirsiniz.',
    'data.chooseFile': 'CSV dosyası seç', 'data.noFile': 'Henüz dosya seçilmedi.',
    'data.manualTitle': 'Elle okuma ekle', 'data.manualValue': 'Glukoz değeri ({unit})', 'data.manualDateTime': 'Tarih ve saat', 'data.manualNow': 'Şimdi', 'data.manualSource': 'Kaynak', 'data.manualSource.fingerstick': 'Parmak ucu', 'data.manualSource.other': 'Diğer', 'data.manualAdd': 'Okumayı ekle',
    'data.manualSaved': 'Okuma eklendi.', 'data.manualBadValue': 'Geçerli bir glukoz değeri girin (20–600 mg/dL veya eşdeğeri).', 'data.manualBadDate': 'Geçerli bir tarih ve saat girin.', 'data.manualFuture': 'Gelecekteki bir zaman için okuma eklenemez.', 'data.manualDup': 'Bu tarih ve saatte aynı kaynakla bir okuma zaten var.',
    'data.entriesTitle': 'Okumalar', 'data.entriesCount': '{n} okuma', 'data.filter.all': 'Tümü', 'data.filter.cgm': 'CGM', 'data.filter.manual': 'Elle girilenler', 'data.entriesEmpty': 'Henüz okuma yok.', 'data.entriesEmptyBody': 'Başlamak için sensörünüzden CSV içe aktarın veya elle bir okuma ekleyin.', 'data.entriesMore': 'Daha fazla göster ({n} kaldı)',
    'data.entryEdit': 'Okumayı düzenle', 'data.entryDelete': 'Okumayı sil', 'data.entryDeleteConfirm': 'Bu okuma silinsin mi? Bu işlem geri alınamaz.', 'data.entrySaved': 'Okuma güncellendi.', 'data.entryDeleted': 'Okuma silindi.', 'data.editValue': 'Değer ({unit})', 'data.editTime': 'Tarih ve saat', 'data.editSource': 'Kaynak', 'data.entryTime': 'Zaman', 'data.entryValue': 'Glukoz', 'data.entrySource': 'Kaynak', 'data.sampleLocked': 'Örnek veri yüklüyken okumalar burada düzenlenemez. Örnek veriyi tek dokunuşla kaldırabilirsiniz.',
    'data.exportsTitle': 'Dışa aktarma ve içe aktarma', 'data.exportStats': 'İstatistikleri CSV olarak indir', 'data.exportRaw': 'Düz JSON yedeği indir (şifresiz)', 'data.exportEncrypted': 'Parola korumalı JSON yedeği indir', 'data.importJson': 'JSON yedeğini içe aktar (düz veya korumalı)', 'data.exportNote': 'Dosyalar doğrudan cihazınıza indirilir. Uygulama hiçbir veriyi hiçbir yere yüklemez. Düz JSON yedeği şifreli değildir.', 'data.exportStatsDone': 'İstatistik CSV dosyası indirildi.', 'data.exportRawDone': 'JSON yedeği indirildi.', 'data.exportEmpty': 'Dışa aktarılacak okuma yok.', 'data.exportStatsSample': 'Örnek veri yüklü olduğu için indirilen istatistikler kurgusal örnek verileri içerir ve dosya adında “sample” yazar.', 'data.exportRawExcludesSample': 'JSON yedeğine yalnızca gerçek verileriniz eklenir; örnek veriler hiçbir zaman dışa aktarılmaz.',
    'data.encExport.title': 'Parola korumalı JSON yedeği', 'data.encExport.note': 'Yedek bu tarayıcıda AES-GCM ile şifrelenir. Güçlü bir parola kullanın ve dosyayı güvenli bir yerde saklayın. Parolayı unutursanız yedek açılamaz. Bu dosyayı ele geçiren biri parolayı çevrimdışı deneyebilir.', 'data.encExport.done': 'Parola korumalı JSON yedeği indirildi.',
    'backup.password': 'Parola', 'backup.passwordConfirm': 'Parolayı yeniden girin', 'backup.passwordShort': 'En az 8 karakterlik bir parola girin.', 'backup.passwordMismatch': 'Parolalar aynı değil.', 'backup.passwordRequired': 'Parolayı girin.', 'backup.exportBtn': 'Şifrele ve indir', 'backup.unlockBtn': 'Yedeği aç', 'backup.encrypting': 'Yedek şifreleniyor…', 'backup.decrypting': 'Yedek açılıyor…', 'backup.noCrypto': 'Bu tarayıcı veya bağlantı WebCrypto şifrelemeyi desteklemiyor. Parola korumalı yedek kullanılamıyor. GitHub Pages (HTTPS) veya localhost üzerinden açın.', 'backup.exportFailed': 'Yedek şifrelenemedi veya indirilemedi. Lütfen tekrar deneyin.', 'backup.importTitle': 'Parola korumalı yedek', 'backup.importNote': 'Bu dosya şifrelenmiş. Açmak için yedek parolasını girin. Parola bu cihazdan çıkmaz.', 'backup.wrongPassword': 'Parola yanlış veya dosya bozulmuş. Parolayı kontrol edip tekrar deneyin.', 'backup.corrupt': 'Bu şifreli yedek dosyası bozuk veya eksik. Dosya içe aktarılamadı.', 'backup.badContents': 'Parola doğru, ancak yedeğin içeriği geçersiz. Hiçbir şey değiştirilmedi.',
    'data.json.title': 'JSON yedeğini içe aktar', 'data.json.body': 'Dosya önce doğrulanır ve bir önizleme gösterilir. Şifreli yedeklerde önce parola sorulur. Hiçbir şey siz onaylamadan değişmez.', 'data.json.choose': 'JSON dosyası seç', 'data.json.parsing': 'Dosya doğrulanıyor…', 'data.json.invalidTitle': 'Bu dosya içe aktarılamadı', 'data.json.invalidBody': 'JSON yedeği katı şema doğrulamasından geçemedi.',
    'data.json.previewTitle': 'Yedek önizlemesi', 'data.json.readings': '{n} okuma', 'data.json.profiles': '{n} aralık profili', 'data.json.range': 'Okuma tarihleri: {from} – {to}', 'data.json.noReadings': 'Okuma yok', 'data.json.settings': 'Ayarlar, gebelik bilgileri ve sorular da yedeğe dahildir.', 'data.json.mode': 'İçe aktarma modu', 'data.json.merge': 'Birleştir (mevcut verileri koru)', 'data.json.replace': 'Değiştir (mevcut verilerin yerine koy)',
    'data.json.mergeNote': 'Birleştir: Mevcut ayarlarınız ve profilleriniz kalır. Yeni aralık profilleri eklenir; aynı zaman ve kaynaktaki okumalar atlanır.', 'data.json.replaceNote': 'Değiştir: Mevcut ayarlarınız, profilleriniz, okumalarınız ve notlarınız yedektekiyle değiştirilir. Uygulama kilidiniz mevcut PIN’inizle etkin kalır; kilit bilgileri hiçbir zaman yedekten alınmaz.', 'data.json.commit': 'İçe aktarmayı tamamla',
    'data.json.doneMerge': 'Yedek birleştirildi: {added} yeni okuma eklendi, {skipped} okuma zaten vardı, {profiles} yeni profil eklendi.', 'data.json.doneReplace': 'Yedek yüklendi: {readings} okuma, {profiles} profil.', 'data.json.needReplaceConfirm': 'Değiştir seçeneği mevcut verilerinizi silecek. Onaylıyor musunuz?', 'data.json.lockNote': 'Uygulama kilidi etkinken içe aktarılan veriler mevcut kilit ve PIN’inizle şifrelenerek kaydedilir.',
    'data.dangerTitle': 'Tüm verileri sil', 'data.dangerBody': 'Bu işlem tüm okumaları, aralık profillerini, ayarları, gebelik bilgilerini ve notları bu cihazdan kalıcı olarak siler. Geri alınamaz.', 'data.deleteAll': 'Tüm verileri sil', 'data.deleteAllConfirm1': 'Tüm veriler silinsin mi? Bu işlem geri alınamaz.', 'data.deleteAllConfirm2': 'Son onay: tüm okumalar, profiller, ayarlar ve notlar kalıcı olarak silinecek. Uygulama kilidi de devre dışı bırakılır.', 'data.deleteAllDone': 'Tüm veriler silindi.',

    'csv.title': 'CSV içe aktarma sihirbazı', 'csv.stepMap': 'Sütunları eşleştir', 'csv.stepResult': 'Sonuç', 'csv.file': 'Dosya: {name}', 'csv.readingRows': '{n} satır okundu…', 'csv.analyzeFailed': 'Dosya okunamadı. Geçerli bir CSV dosyası olduğundan emin olun.', 'csv.workerBlocked': 'Tarayıcı arka plan işleyicisini başlatamadı. Dosya içe aktarılmadı.', 'csv.emptyFile': 'Dosyada veri satırı bulunamadı.',
    'csv.detected': 'Algılanan düzen: {layout}. Bu yalnızca bir tahmindir; her alanı önizlemeden kontrol edin.', 'csv.layout.dexcom': 'Dexcom Clarity', 'csv.layout.libre': 'FreeStyle Libre', 'csv.layout.carelink': 'Medtronic CareLink', 'csv.layout.generic': 'Genel CSV', 'csv.noHeader': 'Başlık satırı bulunamadı; sütunlar numaralandı. İlk satır veri olarak okunur.', 'csv.headerRow': 'Başlık satırı {n}. satırda bulundu.', 'csv.delimiter': 'Ayırıcı: {d}', 'csv.delim.comma': 'virgül', 'csv.delim.semicolon': 'noktalı virgül', 'csv.delim.tab': 'sekme', 'csv.rowsFound': '{n} veri satırı bulundu.',
    'csv.mappingTitle': 'Sütun eşleştirme', 'csv.timeLayout': 'Zaman damgası düzeni', 'csv.single': 'Tek sütun', 'csv.separate': 'Ayrı tarih ve saat sütunları', 'csv.timeCol': 'Zaman damgası sütunu', 'csv.dateCol': 'Tarih sütunu', 'csv.clockCol': 'Saat sütunu', 'csv.glucoseCol': 'Glukoz sütunu', 'csv.unit': 'Birim', 'csv.format': 'Zaman damgası biçimi', 'csv.timezone': 'Saat dilimi yorumu', 'csv.tz.local': 'Dosyadaki saat yerel saat kabul edilsin', 'csv.tz.utc': 'Dosyadaki saat UTC kabul edilip yerel saate çevrilsin', 'csv.format.auto': 'Otomatik algıla', 'csv.format.iso': 'ISO 8601 (YYYY-AA-GG SS:DD)', 'csv.format.ymd': 'Yıl-Ay-Gün SS:DD', 'csv.format.ymd_12': 'Yıl-Ay-Gün SS:DD ÖÖ/ÖS', 'csv.format.dmy': 'Gün-Ay-Yıl SS:DD', 'csv.format.mdy': 'Ay-Gün-Yıl SS:DD', 'csv.format.dmy_dot': 'Gün.Ay.Yıl SS:DD', 'csv.format.dmy_12': 'Gün/Ay/Yıl SS:DD ÖÖ/ÖS', 'csv.format.mdy_12': 'Ay/Gün/Yıl SS:DD ÖÖ/ÖS', 'csv.formatHint': 'Önizlemedeki “Ayrıştırılan zaman” sütununa bakarak doğru biçimi seçin.',
    'csv.filterTitle': 'Kayıt türü filtresi (isteğe bağlı)', 'csv.filterCol': 'Yalnızca bu sütun', 'csv.filterValue': 'değeri şuna eşitse', 'csv.filterNone': 'Filtre yok', 'csv.filterHint': 'Karışık kayıt türleri içeren dosyalarda yalnızca glukoz satırlarını seçmek için kullanılır. Boş hücreli satırlar her durumda atlanır.',
    'csv.previewTitle': 'İlk 10 satırın önizlemesi', 'csv.previewNote': 'Geçerli eşleştirmeyle ilk 10 veri satırı. Başlık ve meta veri satırları sayılmaz.', 'csv.col.row': 'Satır', 'csv.col.rawTime': 'Ham zaman', 'csv.col.rawGlucose': 'Ham glukoz', 'csv.col.parsedTime': 'Ayrıştırılan zaman', 'csv.col.parsedValue': 'Değer ({unit})', 'csv.col.status': 'Durum', 'csv.previewEmpty': 'Önizlenecek veri satırı yok.', 'csv.status.ok': 'Hazır', 'csv.status.nonGlucoseRow': 'Atlanır: glukoz satırı değil', 'csv.status.emptyGlucose': 'Atlanır: glukoz hücresi boş', 'csv.status.nonNumericGlucose': 'Atlanır: sayısal glukoz değil', 'csv.status.outOfRange': 'Atlanır: 20–600 mg/dL dışında', 'csv.status.badTimestamp': 'Atlanır: zaman okunamadı',
    'csv.importCount': '{n} okumayı içe aktar', 'csv.importing': 'İçe aktarılıyor…', 'csv.progress': '{done} / {total} satır denetleniyor…', 'csv.cancel': 'Vazgeç', 'csv.back': 'Eşleştirmeye dön', 'csv.resultTitle': 'İçe aktarma tamamlandı', 'csv.newReadings': '{n} yeni okuma', 'csv.duplicates': '{n} yinelenen okuma atlandı', 'csv.ignored': '{n} satır yok sayıldı', 'csv.ignoredTitle': 'Yok sayılan satırların nedenleri', 'csv.reason.nonGlucoseRow': 'Glukoz satırı değil (filtre)', 'csv.reason.emptyGlucose': 'Glukoz hücresi boş', 'csv.reason.nonNumericGlucose': 'Glukoz değeri sayısal değil', 'csv.reason.outOfRange': 'Değer 20–600 mg/dL dışında', 'csv.reason.badTimestamp': 'Zaman damgası okunamadı', 'csv.finish': 'Tamam', 'csv.nothingNew': 'Yeni okuma eklenmedi.', 'csv.sourceNote': 'CSV okumaları CGM olarak kaydedilir; yinelenen okumalar zaman damgası + kaynak (“cgm”) eşleşmesine göre atlanır. Dosya cihazınızdan çıkmaz.',
    'csv.errorGeneric': 'İçe aktarma tamamlanamadı. Lütfen tekrar deneyin.', 'csv.total': 'Toplam veri satırı: {n}', 'csv.saveFailed': 'Okumalar kaydedilemedi. Cihaz depolama alanını kontrol edin.', 'csv.analyzing': 'Dosya okunuyor…',

    'settings.title': 'Ayarlar', 'settings.lede': 'Dili, birimleri, gebelik bilgilerinizi, aralık profillerinizi ve gizlilik seçeneklerinizi yönetin.', 'settings.languageTitle': 'Dil', 'settings.language': 'Uygulama dili', 'settings.lang.tr': 'Türkçe', 'settings.lang.en': 'English',
    'settings.displayTitle': 'Görünüm ve birimler', 'settings.unit': 'Glukoz birimi', 'settings.theme': 'Tema', 'settings.theme.auto': 'Sistemle uyumlu (otomatik)', 'settings.theme.light': 'Açık', 'settings.theme.dark': 'Koyu', 'settings.largeText': 'Büyük metin modu', 'settings.hideNumbers': 'Sayıları ekranda gizle (kalabalık ortamlar için)', 'settings.emergency': 'Acil durum numarası', 'settings.emergencyHint': 'Acil belirtiler sayfasındaki arama bağlantısında kullanılır. Varsayılan 112’dir.', 'settings.emergencyInvalid': 'Yalnızca rakam, boşluk, +, -, parantez kullanın (en fazla 20 karakter).', 'settings.displaySaved': 'Görünüm ayarları kaydedildi.',
    'settings.timelineTitle': 'Gebelik zaman çizelgesi', 'settings.timelineSave': 'Gebelik bilgilerini kaydet',
    'settings.profilesTitle': 'Aralık profilleri', 'settings.profilesIntro': 'Hedef aralıklarınızı ve eşiklerinizi kendiniz girin. Bakım ekibiniz hedefleri değiştirdiğinde yeni bir başlangıç tarihiyle yeni bir profil ekleyin; geçmiş okumalar kendi tarihlerinde geçerli olan profille değerlendirilir.', 'settings.addProfile': 'Aralık profili ekle', 'settings.noProfiles': 'Henüz aralık profili yok. Aralık istatistikleri için bakım ekibinizin verdiği hedef aralığı girin.', 'settings.profileRange': 'Hedef: {low}–{high} {unit}', 'settings.profileMeta': 'Çok düşük: {vlow} · Düşük eşiği: {low} · Yüksek eşiği: {high} · Çok yüksek: {vhigh} ({unit})', 'settings.profileMetaNoExtras': 'Düşük eşiği: {low} · Yüksek eşiği: {high} ({unit}) · isteğe bağlı çok düşük / çok yüksek eşiği girilmedi', 'settings.profileOpen': 'Başlangıç tarihi yok (en baştan geçerli)',
    'settings.analysisTitle': 'Analiz ayarları', 'settings.overnightStart': 'Gece penceresi başlangıcı', 'settings.overnightEnd': 'Gece penceresi bitişi', 'settings.splitOvernight': 'Özet ekranında gece / gündüz ayrımını göster', 'settings.overnightHint': 'Gece penceresi yerel saate göre uygulanır. Örneğin 00:00–06:00.', 'settings.dataMode': 'İstatistiklerde kullanılacak okumalar', 'settings.dataMode.cgm': 'Yalnızca CGM', 'settings.dataMode.all': 'Tüm okumalar (CGM + elle girilenler)', 'settings.dataModeHint': 'Parmak ucu okumaları her zaman günlük izde ayrı işaretle görünür. İstatistiklere katılıp katılmayacaklarını burada seçersiniz.', 'settings.cgmInterval': 'Beklenen CGM ölçüm aralığı', 'settings.cgmInterval.auto': 'Otomatik (veriden; yoksa 5 dk)', 'settings.cgmInterval.hint': 'Kapsam yüzdesi bu ölçüm aralığına göre beklenen okuma sayısını hesaplar.', 'settings.gapLimit': 'Boşluk sınırı (dakika)', 'settings.gapLimitHint': 'İki okuma arasındaki süre bu sınırı aşarsa aradaki süre eksik veri sayılır ve hiçbir aralığa yazılmaz. Varsayılan 20 dakikadır.', 'settings.coverageWarn': 'Düşük kapsam uyarı düzeyi (%)', 'settings.coverageWarnHint': 'Kapsam bu yüzdenin altında kalırsa “Bu dönemde az okuma var. Dikkatle yorumlayın.” notu gösterilir. Tıbbi bir eşik değildir.', 'settings.analysisSave': 'Analiz ayarlarını kaydet', 'settings.analysisSaved': 'Analiz ayarları kaydedildi.', 'settings.analysisInvalid': 'Değerleri kontrol edin: boşluk sınırı 5–180 dakika, uyarı düzeyi %0–100 arasında olmalı ve gece başlangıcı ile bitişi farklı olmalıdır.',
    'settings.lockTitle': 'Gizlilik ve uygulama kilidi', 'settings.lockIntro': 'İsteğe bağlı kilit, cihazınızdaki verileri PIN veya parolanızla şifreler (WebCrypto: PBKDF2 + AES-GCM).', 'settings.lockHonest': 'Bu koruma, paylaşılan veya kaybolmuş bir telefonda başkalarının göz atmasına karşı korur; kararlı bir saldırgana karşı tam güvenlik sağlamaz. PIN veya parolanızı unutursanız veriler kurtarılamaz. Kilidi etkinleştirmeden önce JSON yedeği almanızı öneririz.', 'settings.lockEnable': 'Uygulama kilidini etkinleştir', 'settings.lockEnabled': 'Uygulama kilidi etkin', 'settings.lockDisable': 'Uygulama kilidini devre dışı bırak', 'settings.lockNow': 'Şimdi kilitle', 'settings.lockChange': 'PIN / parolayı değiştir', 'settings.lockSetupTitle': 'Uygulama kilidini etkinleştir', 'settings.lockNewPin': 'Yeni PIN veya parola (en az 4 karakter)', 'settings.lockConfirmPin': 'Yeni PIN veya parolayı yeniden girin', 'settings.lockCurrentPin': 'Mevcut PIN veya parola', 'settings.lockEnableBtn': 'Kilidi etkinleştir ve şifrelemeyi başlat', 'settings.lockDisableBtn': 'Kilidi devre dışı bırak', 'settings.lockChangeBtn': 'PIN / parolayı değiştir', 'settings.lockPinShort': 'En az 4 karakter girin.', 'settings.lockPinMismatch': 'PIN veya parolalar aynı değil.', 'settings.lockWrong': 'Mevcut PIN veya parola yanlış.', 'settings.lockEnabledToast': 'Uygulama kilidi etkinleştirildi. Verileriniz artık bu cihazda şifreleniyor.', 'settings.lockDisabledToast': 'Uygulama kilidi devre dışı bırakıldı. Verileriniz artık şifresiz saklanıyor.', 'settings.lockChangedToast': 'PIN veya parola değiştirildi.', 'settings.lockNoCrypto': 'Bu tarayıcı veya bağlantı WebCrypto şifrelemeyi desteklemiyor. Uygulama kilidi kullanılamıyor. GitHub Pages (HTTPS) veya localhost üzerinden açın.', 'settings.lockBackupSuggestion': 'Kilidi etkinleştirmeden önce yedek almak ister misiniz?', 'settings.lockAutoTime': 'Hareketsizlik sonrası otomatik kilitleme', 'settings.lockAutoHint': 'Uygulama bu süre boyunca kullanılmazsa kilitlenir. 0 = otomatik kilitleme kapalı.', 'settings.lockAutoSaved': 'Otomatik kilitleme süresi kaydedildi.', 'settings.lockMinutes.none': 'Otomatik kilitleme kapalı', 'settings.lockMinutesUnit': '{n} dakika', 'settings.lockBackupBtn': 'Önce JSON yedeği indir', 'settings.lockBusy': 'Şifreleme anahtarı hazırlanıyor… bu birkaç saniye sürebilir.',
    'settings.sampleTitle': 'Örnek veri', 'settings.sampleBody': 'Yaklaşık 60 günlük kurgusal CGM verisi, kurgusal bir EDD ve kurgusal bir aralık profili yükleyerek tüm grafikleri önizleyin. Örnek veri yüklüyken grafikler yalnızca örnek veriyi gösterir; gerçek okumalarınız silinmez ve karıştırılmaz. Tek dokunuşla kaldırılır.', 'settings.sampleLoad': 'Örnek veriyi yükle', 'settings.sampleReload': 'Örnek veriyi yenile', 'settings.sampleConfirm': 'Örnek veri yüklensin mi? Örnek veri kaldırılıncaya kadar grafikler yalnızca kurgusal örnek veriyi gösterir. Gerçek okumalarınız silinmez.', 'settings.sampleRemovedToast': 'Örnek veri kaldırıldı. Gerçek verileriniz yeniden gösteriliyor.', 'settings.sampleRealNote': 'Gerçek okumalarınız silinmez; örnek veri kaldırılınca yeniden görünür.', 'settings.sampleActiveNote': 'Örnek veri etkin. Aşağıdaki gerçek profiller ve okumalar istatistiklerde kullanılmıyor.',
    'settings.resetTitle': 'Varsayılanlara sıfırla', 'settings.resetBody': 'Ayarlar, aralık profilleri, gebelik bilgileri, okumalar ve notlar dahil her şeyi siler. Bu işlem geri alınamaz.', 'settings.resetBtn': 'Varsayılanlara sıfırla', 'settings.resetDone': 'Uygulama varsayılanlara sıfırlandı.',
    'settings.aboutTitle': 'Bu uygulama hakkında', 'settings.aboutBody': 'SokeriPregnant, gebelikte tip 1 diyabeti olan kişilerin kendi glukoz verilerini görmesine yardımcı olan bir görüntüleme aracıdır. Tıbbi cihaz değildir; teşhis koymaz, tedavi önermez, insülin dozu hesaplamaz ve gebelik sonuçlarını öngörmez. Keton, tansiyon veya başka klinik değerleri yorumlamaz; yalnızca glukozu izler.', 'settings.aboutData': 'SokeriPregnant hiçbir veriyi hiçbir yere göndermez. Çerez yoktur, üçüncü taraf yoktur, parmak izi izleme yoktur. Adınız veya e-postanız istenmez. Veriler tarayıcınızın IndexedDB deposunda (olmazsa localStorage) saklanır.', 'settings.aboutStorage': 'Depolama modu: {mode}', 'settings.storage.idb': 'IndexedDB', 'settings.storage.ls': 'localStorage (yedek)', 'settings.storage.unavailable': 'Depolama kullanılamıyor; veriler bu oturumda bellekte tutuluyor ve sayfa kapanınca kaybolur.', 'settings.installHint': 'Kurulum: Tarayıcı menüsünden “Uygulamayı yükle” veya “Ana ekrana ekle” seçeneğini kullanın. Kurulumdan sonra çevrimdışı çalışır.', 'settings.version': 'Sürüm {v}',

    'banner.storageCorrupt': 'Kayıtlı veriler okunamadı. Uygulama boş verilerle başladı; hiçbir şey silinmedi. Yeni bir şey kaydettiğinizde bozuk kayıt değiştirilecek.', 'banner.storageUnavailable': 'Bu tarayıcıda kalıcı depolama kullanılamıyor. Veriler yalnızca bu oturumda tutulur.', 'banner.dismiss': 'Anladım',
    'toast.storageError': 'Veriler kaydedilemedi. Cihaz depolama alanı dolu olabilir veya tarayıcı depolamayı engelliyor olabilir.', 'toast.saved': 'Kaydedildi.',
    'chart.hiddenAria': 'Sayıları gizle açık olduğu için grafik gizlendi.', 'chart.stackAria': 'Aralık dağılımı: hedefin altında {below}, hedef aralıkta {inRange}, hedefin üstünde {above}.', 'chart.weekAria': '{week}. gebelik haftası: hedef aralıkta {inRange}, hedefin altında {below}, hedefin üstünde {above}.', 'chart.weekNoData': '{week}. gebelik haftası: yeterli veri yok.', 'chart.agpAria': 'Ambulatuvar glukoz profili. {summary}', 'chart.yAxis': 'Glukoz ({unit})',
    'sample.profileName': 'Örnek profil (kurgusal)',
    'source.cgm': 'CGM', 'source.fingerstick': 'Parmak ucu', 'source.other': 'Diğer', 'source.sample': 'Örnek CGM', 'profile.deleted': 'Aralık profili silindi.', 'csv.colOption': 'Sütun {n}: {name}', 'csv.status.duplicate': 'Atlanır: yinelenen okuma',
    'import.err.notObject': 'Dosya bir SokeriPregnant yedeği değil.', 'import.err.app': 'Bu dosya SokeriPregnant yedeği olarak işaretlenmemiş.', 'import.err.version': 'Yedek sürümü bu uygulama tarafından desteklenmiyor.', 'import.err.generic': 'Yedek dosyasında geçersiz bir alan var.', 'import.err.settings': 'Yedekteki ayarlar geçersiz.', 'import.err.readings': 'Yedekteki okumalar listesi okunamadı.', 'import.err.reading': '{n}. okuma geçersiz.', 'import.err.readingTime': '{n}. okumanın zamanı geçersiz.', 'import.err.readingValue': '{n}. okumanın glukoz değeri 20–600 mg/dL dışında veya geçersiz.', 'import.err.readingSource': '{n}. okumanın kaynağı geçersiz.', 'import.err.profiles': 'Yedekteki aralık profilleri okunamadı.', 'import.err.profile': '{n}. aralık profili geçersiz.', 'import.err.tooLarge': 'Dosya çok büyük veya içindeki kayıt sayısı çok fazla.', 'import.err.json': 'Dosya geçerli bir JSON değil.', 'import.err.encryptedBackup': 'Bu şifreli yedek dosyası eksik veya bozuk. Dosya içe aktarılamadı.',
    'convention.err.format': 'Biçim hafta + gün olmalı, örneğin 13w6d.', 'convention.err.firstTooEarly': '1. trimesterin son günü en az 1w0d olmalıdır.', 'convention.err.order': '2. trimesterin son günü, 1. trimesterin son gününden sonra olmalıdır.', 'convention.err.secondTooLate': '2. trimesterin son günü en geç 41w6d olabilir.'
  };

  const EN = {
    'app.name': 'SokeriPregnant',
    'app.tagline': 'Personal glucose visualization for type 1 diabetes in pregnancy',
    'common.save': 'Save', 'common.cancel': 'Cancel', 'common.close': 'Close', 'common.edit': 'Edit',
    'common.delete': 'Delete', 'common.back': 'Back', 'common.next': 'Next', 'common.done': 'Done',
    'common.add': 'Add', 'common.remove': 'Remove', 'common.confirm': 'Confirm', 'common.today': 'Today',
    'common.optional': 'optional', 'common.none': 'None', 'common.loading': 'Loading…',
    'common.showTable': 'Show data table', 'common.viewDataTable': 'Data table', 'common.hiddenValue': '•••',
    'common.dismiss': 'Dismiss', 'common.unknown': 'Unknown', 'common.yes': 'Yes', 'common.no': 'No',
    'common.approxNote': 'This is approximate; your care team’s dating takes priority.',
    'common.saving': 'Saving…', 'common.saved': 'Saved.', 'common.minutesShort': '{n} min',

    'nav.label': 'Main menu', 'nav.home': 'Overview', 'nav.trace': 'Daily trace', 'nav.agp': 'Ambulatory profile (AGP)',
    'nav.calendar': 'Calendar', 'nav.weeks': 'Weekly by gestational week', 'nav.compare': 'Compare two periods',
    'nav.summary': 'Appointment summary', 'nav.data': 'Data', 'nav.settings': 'Settings', 'nav.urgent': 'Urgent symptoms?',
    'nav.privacyNote': 'Your data stays on this device.', 'nav.menu': 'Menu', 'nav.closeMenu': 'Close menu',
    'header.hideNumbers': 'Hide numbers', 'header.showNumbers': 'Show numbers', 'header.hiddenPill': 'Numbers hidden',
    'skip.link': 'Skip to content',

    'urgent.title': 'Urgent symptoms', 'urgent.body': 'If you feel unwell or have urgent symptoms, call your local emergency number ({number}) or your care team now.',
    'urgent.call': 'Call {number}', 'urgent.note': 'SokeriPregnant cannot assess your symptoms or give medical advice. This app is not an emergency service.',
    'urgent.q': 'Urgent symptoms?', 'urgent.noteNumber': 'You can change the emergency number in Settings.',

    'gate.onboard.title': 'Welcome to SokeriPregnant',
    'gate.onboard.lede': 'A simple viewing tool that helps you see your glucose data in pregnancy against the target range you enter yourself.',
    'gate.onboard.p1t': 'A tool for education and visualization', 'gate.onboard.p1b': 'It is not a medical device, does not give medical advice and does not calculate insulin doses. Always follow your care team’s treatment plan.',
    'gate.onboard.p2t': 'Your data never leaves your device', 'gate.onboard.p2b': 'No account, no server, no ads. You are not asked for your name or email. All data is processed and stored on this device.',
    'gate.onboard.p3t': 'You enter the target range', 'gate.onboard.p3b': 'The app never suggests target values. You enter the range your care team gave you.',
    'gate.onboard.accept': 'I understand, continue', 'gate.onboard.lang': 'Language', 'gate.onboard.urgent': 'Urgent symptoms?',
    'gate.onboard.privacyMore': 'Privacy: SokeriPregnant sends no data anywhere. It stores data on your device only as far as your browser allows. An optional app lock encrypts your data on the device.',

    'gate.lock.title': 'SokeriPregnant is locked', 'gate.lock.lede': 'Enter your PIN or passphrase to open your data.',
    'gate.lock.label': 'PIN or passphrase', 'gate.lock.unlock': 'Unlock', 'gate.lock.busy': 'Checking…',
    'gate.lock.wrong': 'Could not unlock. Check your PIN or passphrase.', 'gate.lock.corrupt': 'The encrypted data could not be read. The data may be damaged.',
    'gate.lock.forgot': 'I forgot my PIN or passphrase', 'gate.lock.forgotNote': 'A PIN or passphrase cannot be recovered. If you forget it, the encrypted data cannot be restored. This lock protects against casual access on a shared or lost phone, not against a determined attacker.',
    'gate.lock.reset': 'Delete all data and reset the app', 'gate.lock.resetConfirm': 'This permanently deletes the encrypted data and cannot be undone. Continue?',
    'gate.lock.resetDone': 'Data deleted. The app was reset.', 'gate.lock.urgent': 'Urgent symptoms?',
    'gate.lock.noCrypto': 'Secure encryption is not available in this browser. The lock cannot be opened.',

    'band.below': 'Below range', 'band.inRange': 'In range', 'band.above': 'Above range',
    'band.veryLow': 'Very low', 'band.low': 'Below range', 'band.high': 'Above range', 'band.veryHigh': 'Very high',
    'range.enterCta': 'Enter my target range', 'range.requiredTitle': 'Range statistics need your own target range',
    'range.requiredBody': 'Enter the range your care team gave you. SokeriPregnant does not recommend target values. Without a range, you can still view your raw data in the daily trace and AGP.',
    'range.rawNote': 'You have not entered a target range yet. Enter your own range to see in-range percentages and the colored range bar. You can still view raw readings in the daily trace and AGP charts.',
    'range.noneYet': 'No target range yet', 'range.sample': 'Sample range (fictional)', 'range.inUse': 'Range in use',
    'range.yourRange': 'Your range: {low}–{high} {unit}', 'range.multi': 'Ranges used in this period',
    'range.multiNote': 'Each reading is checked against the range that was active on its date.', 'range.noRange': 'No range entered',
    'range.profileFallback': 'Range profile',
    'profile.new': 'New range profile', 'profile.edit': 'Edit range profile', 'profile.name': 'Profile name',
    'profile.namePh': 'Example: My care team’s range', 'profile.startDate': 'Start date (optional)',
    'profile.startHint': 'Applies from this date onward. Leave empty to apply from the beginning. Only one profile can have an empty start date.',
    'profile.thresholdsTitle': 'Thresholds ({unit})', 'profile.veryLow': 'Very low threshold', 'profile.low': 'Low threshold',
    'profile.targetLow': 'Target lower bound', 'profile.targetHigh': 'Target upper bound', 'profile.high': 'High threshold',
    'profile.veryHigh': 'Very high threshold', 'profile.unitNote': 'Enter values in the unit your care team uses: {unit}.',
    'profile.enterRangeNote': 'Enter the range your care team gave you. SokeriPregnant does not recommend target values.',
    'profile.optionalHint': 'Optional. If left empty, the whole below or above section is shown as one segment.',
    'profile.deleteConfirm': 'Delete the profile “{name}”? Readings are not deleted; statistics are calculated with the remaining profiles.',
    'profile.noProfiles': 'No saved range profiles yet.', 'profile.openEnded': 'No start date (applies from the beginning)',
    'profile.startFrom': 'From {date}', 'profile.invalid': 'The profile was not saved. Check the marked fields.',
    'profile.err.generic': 'The profile could not be read.', 'profile.err.name': 'Enter a short name for the profile (up to 60 characters).',
    'profile.err.required': 'Enter a number for every required threshold.', 'profile.err.bounds': 'Thresholds must be between 20 and 600 mg/dL (about 1.1–33.3 mmol/L).',
    'profile.err.targetOrder': 'The target lower bound must be less than the target upper bound.', 'profile.err.lowOrder': 'The low threshold cannot be greater than the target lower bound.',
    'profile.err.highOrder': 'The high threshold cannot be less than the target upper bound.', 'profile.err.vlowOrder': 'The very low threshold must be less than the low threshold.',
    'profile.err.vhighOrder': 'The very high threshold must be greater than the high threshold.', 'profile.err.order': 'Thresholds must be in increasing order.',
    'profile.err.startDate': 'Enter a valid start date or leave the field empty.', 'profile.err.startDup': 'Two profiles cannot have the same start date. Only one profile can have an empty start date.',

    'period.label': 'Period', 'period.last7': 'Last 7 days', 'period.last14': 'Last 14 days', 'period.last30': 'Last 30 days',
    'period.gestWeek': 'A specific gestational week', 'period.trimester': 'Trimester', 'period.pregnancy': 'Whole pregnancy', 'period.custom': 'Custom date range',
    'period.weekLabel': 'Gestational week', 'period.weekOption': 'Week {week} ({from} – {to})', 'period.tri1': 'First trimester', 'period.tri2': 'Second trimester', 'period.tri3': 'Third trimester',
    'period.start': 'Start', 'period.end': 'End', 'period.profileMode': 'Range profile', 'period.byDate': 'By reading date (default)',
    'period.range': '{from} – {to}', 'period.label.gestWeek': 'Gestational week {week}', 'period.label.trimester': 'Trimester {n}', 'period.label.pregnancy': 'Whole pregnancy', 'period.label.custom': 'Custom period',
    'period.invalid.needDating': 'This period needs an estimated due date (EDD) or the first day of your last menstrual period (LMP).',
    'period.invalid.outsidePregnancy': 'This period falls after the delivery date you entered.', 'period.invalid.badCustom': 'Choose a start and end date. The start cannot be after the end.',
    'period.invalid.badPeriod': 'This period is not available.', 'period.effectiveNote': 'Data up to now is included in the calculation.',
    'period.goTimeline': 'Set up dating',

    'timeline.mode': 'Pregnancy status', 'timeline.mode.planning': 'Not pregnant / planning', 'timeline.mode.pregnant': 'Pregnant',
    'timeline.method': 'Dating method', 'timeline.method.edd': 'Estimated due date (EDD)', 'timeline.method.lmp': 'First day of last menstrual period (LMP)',
    'timeline.datingDate.edd': 'Estimated due date', 'timeline.datingDate.lmp': 'First day of last menstrual period',
    'timeline.deliveryDate': 'Delivery date (optional)', 'timeline.datingHint': 'The standard 280-day convention is used: EDD = LMP + 280 days.',
    'timeline.deliveryHint': 'After the delivery date, gestational age labels stop; the delivery date is marked on charts.',
    'timeline.approxNote': 'Gestational age is approximate; your care team’s dating takes priority.', 'timeline.approxShort': 'approximate; your care team’s dating takes priority',
    'timeline.datingResult': 'Calculated: EDD {edd} · LMP {lmp}', 'timeline.gaShort': '{w}w {d}d', 'timeline.gaLong': '{w} weeks {d} days',
    'timeline.trimester': 'Trimester {n}', 'timeline.chip.pregnant': 'Approx. {ga} · {tri}', 'timeline.chip.postpartum': 'Postpartum',
    'timeline.chip.before': 'Before pregnancy dating', 'timeline.chip.planning': 'No pregnancy dating',
    'timeline.status.none': 'No pregnancy dating entered', 'timeline.current': 'Now: approx. {ga} · {tri}',
    'timeline.saved': 'Pregnancy information saved.', 'timeline.needTitle': 'Pregnancy dating needed',
    'timeline.needBody': 'For views by gestational age, enter your estimated due date or LMP in Settings.',
    'timeline.conventionTitle': 'Trimester boundaries (convention used)', 'timeline.conventionUsed': 'Convention used: first trimester up to {first}, second trimester up to {second}, third trimester after that.',
    'timeline.conventionFirst': 'Last day of first trimester', 'timeline.conventionSecond': 'Last day of second trimester',
    'timeline.conventionHint': 'Format: weeks + days, for example 13w6d. This is only a convention; your care team may use different boundaries.',
    'timeline.deliveryMarker': 'Delivery date', 'timeline.firstTrimester': 'First trimester', 'timeline.secondTrimester': 'Second trimester', 'timeline.thirdTrimester': 'Third trimester',
    'timeline.planningNote': 'No pregnancy dating is entered. Calendar views work; gestational-age views need dating.',
    'timeline.realHiddenBySample': 'While sample data is loaded, pregnancy views use the sample dating. Your real dating is stored here and used again when you remove the sample data.',
    'timeline.err.datingMissing': 'Enter a date for pregnant mode, or choose planning mode.', 'timeline.err.dateInvalid': 'Enter a valid date.',
    'timeline.err.deliveryBeforeLmp': 'The delivery date cannot be before the start of the pregnancy.',
    'home.title': 'Overview', 'home.lede': 'A simple summary of your glucose readings for the selected period.',
    'home.sampleBanner': 'Sample data is loaded. Charts show fictional sample data only; your real readings are hidden while it is active.',
    'home.sampleRemove': 'Remove sample data', 'stat.teamNote': 'Talk to your care team about these numbers.',
    'home.empty.title': 'Add data to begin', 'home.empty.body': 'Import a CSV from your sensor, add a reading manually, or load sample data to preview every chart.',
    'home.start.import': 'Import CSV', 'home.start.manual': 'Add a reading', 'home.start.sample': 'Load sample data',
    'home.noData.title': 'No readings in this period', 'home.noData.body': 'Choose another period, import a CSV or add a reading manually.',
    'home.notEnough': 'There is not enough CGM data in this period to calculate how time was spent across the ranges. You can still view raw readings in the daily trace and AGP charts.',
    'home.rawMetricsTitle': 'Raw reading summary', 'home.rawMetricsBody': 'These are not range percentages; they are a simple summary of your readings.',
    'home.aboutTitle': 'About these numbers', 'home.aboutBody': 'Range percentages are time-weighted: each reading counts for the interval until the next reading. Gaps longer than {gap} minutes are treated as missing data and are not counted in any range. Mean, standard deviation and CV are calculated per reading. Coverage is the percentage of expected CGM readings present in the period.',
    'home.splitTitle': 'Overnight / daytime', 'home.overnightTitle': 'Overnight ({start}–{end})', 'home.daytimeTitle': 'Daytime', 'home.splitNote': 'Readings are split by local clock time. You can change the overnight window in Settings.', 'home.noTime': 'Not enough data',
    'home.openTrace': 'Open daily trace', 'home.openAgp': 'Open AGP chart', 'home.openSummary': 'Open appointment summary', 'home.changePeriod': 'Change period',
    'home.dataMode.noteCgm': 'Range statistics use CGM readings only. Fingerstick readings appear as separate markers in the daily trace.', 'home.dataMode.noteAll': 'Range statistics use CGM and manually entered readings together.',
    'home.sampleLoadedToast': 'Fictional sample data loaded. Charts show sample data only.',

    'metric.mean': 'Mean glucose', 'metric.sd': 'Standard deviation', 'metric.cv': 'Coefficient of variation (CV)', 'metric.minMax': 'Lowest – highest', 'metric.readings': 'Number of readings', 'metric.cgmReadings': 'CGM readings', 'metric.coverage': 'CGM coverage', 'metric.expected': 'Expected interval', 'metric.everyMin': 'Every {min} min', 'metric.coverageHint': 'Percentage of expected CGM readings present in the period', 'metric.expectedCount': '{n} readings expected', 'metric.covered': 'Time covered', 'metric.notAvailable': '–',
    'caution.lowCoverage': 'Few readings in this period. Interpret with caution.',

    'trace.title': 'Daily trace', 'trace.lede': 'One day of glucose values, with the target band and manually entered markers.',
    'trace.prev': 'Previous day', 'trace.next': 'Next day', 'trace.dateLabel': 'Day', 'trace.today': 'Today', 'trace.latest': 'Latest reading day',
    'trace.noData.title': 'No readings for this day', 'trace.noData.body': 'Choose another day, add a reading manually or import a CSV.', 'trace.noData.ctaImport': 'Import CSV', 'trace.noData.ctaManual': 'Add a reading',
    'trace.cgmCount': '{n} CGM readings', 'trace.fingerCount': '{n} fingerstick readings', 'trace.otherCount': '{n} other manual readings',
    'trace.pointHint': 'Tap or focus a point to see its value and time.', 'trace.pointAria': '{time}, {value}, {source}', 'trace.pointSource': 'Source: {source}',
    'trace.legendTarget': 'Target band ({low}–{high} {unit})', 'trace.legendLow': 'Low threshold ({v} {unit})', 'trace.legendHigh': 'High threshold ({v} {unit})', 'trace.legendVeryLow': 'Very low threshold ({v} {unit})', 'trace.legendVeryHigh': 'Very high threshold ({v} {unit})', 'trace.legendFinger': 'Fingerstick reading', 'trace.legendOther': 'Other manual reading', 'trace.legendCgm': 'CGM trace',
    'trace.tableTitle': 'Readings for the day', 'trace.tableTime': 'Time', 'trace.tableValue': 'Glucose', 'trace.tableSource': 'Source', 'trace.tableNote': 'The daily trace shows all readings. Which sources count in statistics is set by “Readings used in statistics” in Settings.',
    'trace.summaryDay': '{count} readings · mean {mean} · lowest–highest {min}–{max} {unit}', 'trace.swipeHint': 'Use the left and right arrow keys to move between readings. Home and End go to the first and last reading. To change the day, use the Previous day and Next day buttons, or swipe the chart on a touch screen.',
    'trace.noCgmLine': 'There are no CGM readings on this day; any manual readings are shown as markers.',
    'trace.profileDay': 'Range for this day: {name} · {low}–{high} {unit}', 'trace.noProfileDay': 'No target range is entered for this day; the band and threshold lines are not shown.',

    'agp.title': 'Ambulatory glucose profile (AGP)', 'agp.lede': 'How your glucose values are distributed across the hours of the day in the selected period.',
    'agp.noData.title': 'No readings for AGP in this period', 'agp.noData.body': 'Choose another period or add data.',
    'agp.rawNote': 'No target range has been entered yet. AGP percentile bands are shown without a target band.',
    'agp.legend.p10_90': '10th–90th percentile', 'agp.legend.p25_75': '25th–75th percentile', 'agp.legend.median': 'Median', 'agp.legend.target': 'Target band',
    'agp.targetBand': 'Target band: {name} · {low}–{high} {unit}', 'agp.targetBandNone': 'No target range entered; only percentile bands are shown.',
    'agp.summary': '{count} readings across {bins} time windows. Overall median {median} {unit}; 25th–75th percentiles {p25}–{p75} {unit}.',
    'agp.bandNote': 'Bands are drawn for 30-minute windows with at least 3 readings. Sparser windows are listed in the table.', 'agp.noBands': 'Not enough readings to draw bands; see the table.',
    'agp.tableTitle': 'AGP data table', 'agp.tableWindow': 'Time window', 'agp.tableN': 'Readings', 'agp.tableP10': '10th percentile', 'agp.tableP25': '25th percentile', 'agp.tableP50': 'Median', 'agp.tableP75': '75th percentile', 'agp.tableP85': '85th percentile', 'agp.tableP90': '90th percentile', 'agp.tableEmpty': 'No readings to show in the table.',
    'agp.needMore': 'Time windows with at least 3 readings: {n}.', 'agp.xAxis': 'Time of day', 'agp.yAxis': 'Glucose ({unit})', 'agp.periodNote': 'AGP places all eligible readings from the selected period into 30-minute windows of the day.',

    'calendar.title': 'Calendar heat-map', 'calendar.lede': 'Each day is colored by the percentage of that day spent in your target range. Tap a day to open its trace.',
    'calendar.prevMonth': 'Previous month', 'calendar.nextMonth': 'Next month', 'calendar.today': 'This month', 'calendar.legendTitle': 'Color and pattern key', 'calendar.legend.noData': 'No CGM data', 'calendar.legend.some': 'Readings present, not enough for a percentage', 'calendar.legend.b0': 'In range 0% – <25%', 'calendar.legend.b1': 'In range 25% – <50%', 'calendar.legend.b2': 'In range 50% – <75%', 'calendar.legend.b3': 'In range 75% – 100%',
    'calendar.legendNote': 'Percentages are written in every cell and patterns accompany color, so color never stands alone. The percentage in a cell shows only time in the target range.',
    'calendar.cell': '{date}: {inRange} in range, {below} below range, {above} above range. Select to open the daily trace.', 'calendar.cellNoData': '{date}: no CGM data for range statistics. Select to open the daily trace.', 'calendar.cellSome': '{date}: readings present, not enough for time-in-range statistics. Select to open the daily trace.', 'calendar.cellFuture': '{date}: future day.',
    'calendar.delivery': 'Delivery date', 'calendar.deliveryShort': 'Birth', 'calendar.todayMark': 'Today', 'calendar.someText': 'Little data', 'calendar.tableTitle': 'Daily values table', 'calendar.tableDate': 'Date', 'calendar.tableIn': 'In range', 'calendar.tableBelow': 'Below range', 'calendar.tableAbove': 'Above range', 'calendar.tableReadings': 'Readings', 'calendar.tableEmpty': 'No readings in this month.', 'calendar.tableSome': 'Not enough',
    'calendar.rangeCell': '{v} in range', 'calendar.futureNote': 'Statistics are not shown for future days.',

    'weeks.title': 'Weekly bars by gestational week', 'weeks.lede': 'Each bar is one gestational week and shows the time spent in range, below range and above range in that week.',
    'weeks.noData.title': 'No gestational-week data in this period', 'weeks.noData.body': 'Check your pregnancy dating or choose another period.',
    'weeks.summary': '{count} gestational weeks shown. Bars show time in range, below range and above range.', 'weeks.conventionNote': 'Trimester separators follow the convention used: first trimester up to {first}, second trimester up to {second}.',
    'weeks.tableTitle': 'Weekly values table', 'weeks.tableWeek': 'Gestational week', 'weeks.tableTrimester': 'Trimester', 'weeks.tableIn': 'In range', 'weeks.tableBelow': 'Below range', 'weeks.tableAbove': 'Above range', 'weeks.tableCoverage': 'Coverage', 'weeks.tableReadings': 'Readings', 'weeks.tableEmpty': 'No gestational weeks to show in this period.', 'weeks.noTime': 'Not enough data', 'weeks.weekLabel': 'Week {week}', 'weeks.yAxis': 'Time (%)', 'weeks.xAxis': 'Gestational week', 'weeks.notEnoughWeek': 'Not enough data',
    'weeks.tableNote': 'Only the part of a week inside the selected period and up to today is calculated. Coverage is the percentage of expected CGM readings for that week.',

    'compare.title': 'Compare two periods', 'compare.lede': 'Place two periods side by side. Differences are shown as numbers only, with no positive or negative judgement.',
    'compare.periodA': 'Period A', 'compare.periodB': 'Period B', 'compare.metric': 'Measure', 'compare.valueA': 'A', 'compare.valueB': 'B', 'compare.deltaTitle': 'Difference (A − B)', 'compare.inRange': 'In range', 'compare.below': 'Below range', 'compare.above': 'Above range', 'compare.mean': 'Mean glucose', 'compare.cv': 'CV', 'compare.readings': 'Number of readings', 'compare.coverage': 'CGM coverage', 'compare.pp': 'pp', 'compare.diffPp': '{diff} pp', 'compare.diffGlucose': '{diff} {unit}', 'compare.noJudge': 'This view places numbers side by side; it does not use judgement words such as “good”, “bad” or “successful”.', 'compare.chartTitle': 'Range distribution', 'compare.tableTitle': 'Comparison table', 'compare.periodSummary': '{period}: {inRange} in range, {below} below range, {above} above range.', 'compare.noDataA': 'No readings in period A.', 'compare.noDataB': 'No readings in period B.', 'compare.cautionA': 'Period A: few readings. Interpret with caution.', 'compare.cautionB': 'Period B: few readings. Interpret with caution.', 'compare.chartAria': 'Range distribution for two periods. A: {a}. B: {b}.', 'compare.noTime': 'Not enough data',
    'compare.last7': 'Last 7 days', 'compare.prev7': 'Previous 7 days', 'compare.last14': 'Last 14 days', 'compare.prev14': 'Previous 14 days', 'compare.last30': 'Last 30 days', 'compare.prev30': 'Previous 30 days',

    'summary.title': 'Appointment summary', 'summary.lede': 'A one-page printable summary to take to your appointment. It is generated on this device.', 'summary.print': 'Print / save as PDF',
    'summary.questionsTitle': 'Questions for my care team', 'summary.questionsHint': 'These notes are stored only on your device and are added to the summary.', 'summary.questionsPh': 'For example: What should I ask about overnight readings?',
    'summary.footer': 'Generated locally by SokeriPregnant. Not medical advice.', 'summary.generatedOn': 'Generated: {date}',
    'summary.sampleWatermark': 'SAMPLE DATA — FICTIONAL', 'summary.periodLabel': 'Period', 'summary.rangeTitle': 'Target range(s) used', 'summary.statsTitle': 'Period summary', 'summary.agpTitle': 'Ambulatory glucose profile (AGP)', 'summary.weeksTitle': 'In-range time by gestational week',
    'summary.questionsPrint': 'Questions for my care team', 'summary.noQuestions': '(No note added.)', 'summary.noRange': 'No target range entered. In-range percentages and weekly bars are left out of this summary; AGP percentile bands are shown.', 'summary.rangeByDate': 'Readings are checked against the range active on each date.', 'summary.rangeForced': 'The selected range is used for the whole period: {name}.',
    'summary.noWeeks': 'No gestational-week data for this period.', 'summary.agpNoData': 'No readings for AGP in this period.', 'summary.rangeLine': '{low}–{high} {unit} · very low {vlow} · low threshold {lowT} · high threshold {highT} · very high {vhigh}', 'summary.rangeLineNoExtras': '{low}–{high} {unit} · low threshold {lowT} · high threshold {highT}', 'summary.rangeNone': 'no optional thresholds entered', 'summary.profileLine': '{name}: {range}', 'summary.lineReadings': 'Readings: {n} ({mode})', 'summary.lineCoverage': 'CGM coverage: {coverage} · {cgm} CGM readings · expected interval {min} min', 'summary.lineTeam': 'Talk to your care team about these numbers.',
    'data.title': 'Data', 'data.lede': 'Import CSV files, add readings manually and manage your records. Everything stays on this device.',
    'data.sampleBlocksAdd': 'You cannot add or import readings while sample data is loaded. Remove the sample data first; your real data is not affected.',
    'data.importTitle': 'Import CSV from your device', 'data.importBody': 'Choose a FreeStyle Libre, Dexcom Clarity, Medtronic CareLink or generic CSV file. The file never leaves your device. You can check the columns in the mapping step.',
    'data.chooseFile': 'Choose CSV file', 'data.noFile': 'No file chosen yet.',
    'data.manualTitle': 'Add a reading manually', 'data.manualValue': 'Glucose value ({unit})', 'data.manualDateTime': 'Date and time', 'data.manualNow': 'Now', 'data.manualSource': 'Source', 'data.manualSource.fingerstick': 'Fingerstick', 'data.manualSource.other': 'Other', 'data.manualAdd': 'Add reading',
    'data.manualSaved': 'Reading added.', 'data.manualBadValue': 'Enter a valid glucose value (20–600 mg/dL or equivalent).', 'data.manualBadDate': 'Enter a valid date and time.', 'data.manualFuture': 'A reading cannot be added for a future time.', 'data.manualDup': 'A reading with the same time and source already exists.',
    'data.entriesTitle': 'Readings', 'data.entriesCount': '{n} readings', 'data.filter.all': 'All', 'data.filter.cgm': 'CGM', 'data.filter.manual': 'Manual', 'data.entriesEmpty': 'No readings yet.', 'data.entriesEmptyBody': 'Import a CSV from your sensor or add a reading manually to begin.', 'data.entriesMore': 'Show more ({n} remaining)',
    'data.entryEdit': 'Edit reading', 'data.entryDelete': 'Delete reading', 'data.entryDeleteConfirm': 'Delete this reading? This cannot be undone.', 'data.entrySaved': 'Reading updated.', 'data.entryDeleted': 'Reading deleted.', 'data.editValue': 'Value ({unit})', 'data.editTime': 'Date and time', 'data.editSource': 'Source', 'data.entryTime': 'Time', 'data.entryValue': 'Glucose', 'data.entrySource': 'Source', 'data.sampleLocked': 'Readings cannot be edited here while sample data is loaded. You can remove the sample data in one tap.',
    'data.exportsTitle': 'Export and import', 'data.exportStats': 'Export statistics as CSV', 'data.exportRaw': 'Download plain JSON backup (unencrypted)', 'data.exportEncrypted': 'Download password-protected JSON backup', 'data.importJson': 'Import a JSON backup (plain or protected)', 'data.exportNote': 'Files download directly to your device. The app uploads nothing anywhere. A plain JSON backup is not encrypted.', 'data.exportStatsDone': 'Statistics CSV downloaded.', 'data.exportRawDone': 'JSON backup downloaded.', 'data.exportEmpty': 'There are no readings to export.', 'data.exportStatsSample': 'Sample data is loaded, so the exported statistics contain fictional sample data and the file name includes “sample”.', 'data.exportRawExcludesSample': 'Only your real data is included in a JSON backup; sample data is never exported.',
    'data.encExport.title': 'Password-protected JSON backup', 'data.encExport.note': 'The backup is encrypted in this browser with AES-GCM. Use a strong password and keep the file somewhere safe. If you forget the password, the backup cannot be opened. Anyone who gets the file can try passwords offline.', 'data.encExport.done': 'Password-protected JSON backup downloaded.',
    'backup.password': 'Password', 'backup.passwordConfirm': 'Enter the password again', 'backup.passwordShort': 'Enter a password of at least 8 characters.', 'backup.passwordMismatch': 'The passwords do not match.', 'backup.passwordRequired': 'Enter the password.', 'backup.exportBtn': 'Encrypt and download', 'backup.unlockBtn': 'Open backup', 'backup.encrypting': 'Encrypting backup…', 'backup.decrypting': 'Opening backup…', 'backup.noCrypto': 'This browser or connection does not support WebCrypto encryption. Password-protected backups are unavailable. Open the app over GitHub Pages (HTTPS) or localhost.', 'backup.exportFailed': 'The backup could not be encrypted or downloaded. Please try again.', 'backup.importTitle': 'Password-protected backup', 'backup.importNote': 'This file is encrypted. Enter the backup password to open it. The password does not leave this device.', 'backup.wrongPassword': 'The password is wrong or the file is damaged. Check the password and try again.', 'backup.corrupt': 'This encrypted backup file is damaged or incomplete. The app could not import it.', 'backup.badContents': 'The password is correct, but the backup contents are invalid. Nothing was changed.',
    'data.json.title': 'Import a JSON backup', 'data.json.body': 'The file is validated first and a preview is shown. Encrypted backups ask for the password first. Nothing changes until you confirm.', 'data.json.choose': 'Choose JSON file', 'data.json.parsing': 'Validating file…', 'data.json.invalidTitle': 'This file could not be imported', 'data.json.invalidBody': 'The JSON backup did not pass strict schema validation.',
    'data.json.previewTitle': 'Backup preview', 'data.json.readings': '{n} readings', 'data.json.profiles': '{n} range profiles', 'data.json.range': 'Reading dates: {from} – {to}', 'data.json.noReadings': 'No readings', 'data.json.settings': 'Settings, pregnancy information and questions are included in the backup.', 'data.json.mode': 'Import mode', 'data.json.merge': 'Merge (keep current data)', 'data.json.replace': 'Replace (use instead of current data)',
    'data.json.mergeNote': 'Merge: your current settings and profiles stay. New range profiles are added; readings with the same time and source are skipped.', 'data.json.replaceNote': 'Replace: your current settings, profiles, readings and notes are replaced by the backup. Your app lock stays active with your current PIN; lock credentials are never taken from a backup.', 'data.json.commit': 'Complete import',
    'data.json.doneMerge': 'Backup merged: {added} new readings added, {skipped} readings already existed, {profiles} new profiles added.', 'data.json.doneReplace': 'Backup loaded: {readings} readings, {profiles} profiles.', 'data.json.needReplaceConfirm': 'Replace will delete your current data. Do you confirm?', 'data.json.lockNote': 'When the app lock is on, imported data is saved encrypted with your current lock and PIN.',
    'data.dangerTitle': 'Delete everything', 'data.dangerBody': 'This permanently deletes all readings, range profiles, settings, pregnancy information and notes from this device. It cannot be undone.', 'data.deleteAll': 'Delete everything', 'data.deleteAllConfirm1': 'Delete all data? This cannot be undone.', 'data.deleteAllConfirm2': 'Final confirmation: all readings, profiles, settings and notes will be permanently deleted. The app lock is also turned off.', 'data.deleteAllDone': 'All data deleted.',

    'csv.title': 'CSV import wizard', 'csv.stepMap': 'Match columns', 'csv.stepResult': 'Result', 'csv.file': 'File: {name}', 'csv.readingRows': '{n} rows read…', 'csv.analyzeFailed': 'The file could not be read. Check that it is a valid CSV file.', 'csv.workerBlocked': 'The browser could not start the background worker. The file was not imported.', 'csv.emptyFile': 'No data rows were found in the file.',
    'csv.detected': 'Detected layout: {layout}. This is only an automatic guess; check every field against the preview.', 'csv.layout.dexcom': 'Dexcom Clarity', 'csv.layout.libre': 'FreeStyle Libre', 'csv.layout.carelink': 'Medtronic CareLink', 'csv.layout.generic': 'Generic CSV', 'csv.noHeader': 'No header row was found; columns are numbered and the first row is read as data.', 'csv.headerRow': 'Header row found at row {n}.', 'csv.delimiter': 'Delimiter: {d}', 'csv.delim.comma': 'comma', 'csv.delim.semicolon': 'semicolon', 'csv.delim.tab': 'tab', 'csv.rowsFound': '{n} data rows found.',
    'csv.mappingTitle': 'Column mapping', 'csv.timeLayout': 'Timestamp layout', 'csv.single': 'One column', 'csv.separate': 'Separate date and time columns', 'csv.timeCol': 'Timestamp column', 'csv.dateCol': 'Date column', 'csv.clockCol': 'Time column', 'csv.glucoseCol': 'Glucose column', 'csv.unit': 'Unit', 'csv.format': 'Timestamp format', 'csv.timezone': 'Timezone treatment', 'csv.tz.local': 'Treat the time in the file as local time', 'csv.tz.utc': 'Treat the time in the file as UTC and convert to local time', 'csv.format.auto': 'Auto-detect', 'csv.format.iso': 'ISO 8601 (YYYY-MM-DD HH:MM)', 'csv.format.ymd': 'Year-Month-Day HH:MM', 'csv.format.ymd_12': 'Year-Month-Day HH:MM AM/PM', 'csv.format.dmy': 'Day-Month-Year HH:MM', 'csv.format.mdy': 'Month-Day-Year HH:MM', 'csv.format.dmy_dot': 'Day.Month.Year HH:MM', 'csv.format.dmy_12': 'Day/Month/Year HH:MM AM/PM', 'csv.format.mdy_12': 'Month/Day/Year HH:MM AM/PM', 'csv.formatHint': 'Check the “Parsed time” column in the preview and choose the format that reads it correctly.',
    'csv.filterTitle': 'Record type filter (optional)', 'csv.filterCol': 'Only when this column', 'csv.filterValue': 'equals this value', 'csv.filterNone': 'No filter', 'csv.filterHint': 'Used for files with mixed record types, so that only glucose rows are selected. Rows with empty glucose cells are always skipped.',
    'csv.previewTitle': 'Preview of the first 10 rows', 'csv.previewNote': 'The first 10 data rows with the current mapping. Header and metadata rows are not counted.', 'csv.col.row': 'Row', 'csv.col.rawTime': 'Raw time', 'csv.col.rawGlucose': 'Raw glucose', 'csv.col.parsedTime': 'Parsed time', 'csv.col.parsedValue': 'Value ({unit})', 'csv.col.status': 'Status', 'csv.previewEmpty': 'No data rows to preview.', 'csv.status.ok': 'Ready', 'csv.status.nonGlucoseRow': 'Skipped: not a glucose row', 'csv.status.emptyGlucose': 'Skipped: empty glucose cell', 'csv.status.nonNumericGlucose': 'Skipped: glucose is not numeric', 'csv.status.outOfRange': 'Skipped: outside 20–600 mg/dL', 'csv.status.badTimestamp': 'Skipped: time could not be read',
    'csv.importCount': 'Import {n} readings', 'csv.importing': 'Importing…', 'csv.progress': 'Checking row {done} of {total}…', 'csv.cancel': 'Cancel', 'csv.back': 'Back to mapping', 'csv.resultTitle': 'Import complete', 'csv.newReadings': '{n} new readings', 'csv.duplicates': '{n} duplicate readings skipped', 'csv.ignored': '{n} rows ignored', 'csv.ignoredTitle': 'Reasons for ignored rows', 'csv.reason.nonGlucoseRow': 'Not a glucose row (filter)', 'csv.reason.emptyGlucose': 'Glucose cell empty', 'csv.reason.nonNumericGlucose': 'Glucose value not numeric', 'csv.reason.outOfRange': 'Value outside 20–600 mg/dL', 'csv.reason.badTimestamp': 'Timestamp could not be read', 'csv.finish': 'Done', 'csv.nothingNew': 'No new readings were added.', 'csv.sourceNote': 'CSV readings are stored as CGM. Duplicates are skipped by timestamp + source (“cgm”). The file never leaves your device.',
    'csv.errorGeneric': 'The import could not be completed. Please try again.', 'csv.total': 'Total data rows: {n}', 'csv.saveFailed': 'The readings could not be saved. Check device storage.', 'csv.analyzing': 'Reading file…',

    'settings.title': 'Settings', 'settings.lede': 'Manage language, units, pregnancy information, range profiles and privacy options.', 'settings.languageTitle': 'Language', 'settings.language': 'App language', 'settings.lang.tr': 'Türkçe', 'settings.lang.en': 'English',
    'settings.displayTitle': 'Display and units', 'settings.unit': 'Glucose unit', 'settings.theme': 'Theme', 'settings.theme.auto': 'Match system (auto)', 'settings.theme.light': 'Light', 'settings.theme.dark': 'Dark', 'settings.largeText': 'Large-text mode', 'settings.hideNumbers': 'Hide numbers on screen (for public places)', 'settings.emergency': 'Emergency number', 'settings.emergencyHint': 'Used for the call link on the urgent symptoms page. The default is 112.', 'settings.emergencyInvalid': 'Use only digits, spaces, +, - and parentheses (up to 20 characters).', 'settings.displaySaved': 'Display settings saved.',
    'settings.timelineTitle': 'Pregnancy timeline', 'settings.timelineSave': 'Save pregnancy information',
    'settings.profilesTitle': 'Range profiles', 'settings.profilesIntro': 'Enter your target ranges and thresholds yourself. When your care team changes the targets, add a new profile with a new start date; past readings are checked against the profile that was active on their date.', 'settings.addProfile': 'Add range profile', 'settings.noProfiles': 'No range profiles yet. To see range statistics, enter the target range your care team gave you.', 'settings.profileRange': 'Target: {low}–{high} {unit}', 'settings.profileMeta': 'Very low: {vlow} · Low threshold: {low} · High threshold: {high} · Very high: {vhigh} ({unit})', 'settings.profileMetaNoExtras': 'Low threshold: {low} · High threshold: {high} ({unit}) · no optional very low / very high threshold entered', 'settings.profileOpen': 'No start date (applies from the beginning)',
    'settings.analysisTitle': 'Analysis settings', 'settings.overnightStart': 'Overnight window start', 'settings.overnightEnd': 'Overnight window end', 'settings.splitOvernight': 'Show the overnight / daytime split on Overview', 'settings.overnightHint': 'The overnight window uses local time. For example 00:00–06:00.', 'settings.dataMode': 'Readings used in statistics', 'settings.dataMode.cgm': 'CGM only', 'settings.dataMode.all': 'All readings (CGM + manual)', 'settings.dataModeHint': 'Fingerstick readings always appear as separate markers in the daily trace. Choose here whether they count in statistics.', 'settings.cgmInterval': 'Expected CGM interval', 'settings.cgmInterval.auto': 'Auto (from data; fallback 5 min)', 'settings.cgmInterval.hint': 'Coverage uses this interval to calculate the number of expected readings.', 'settings.gapLimit': 'Gap limit (minutes)', 'settings.gapLimitHint': 'If the time between two readings is longer than this limit, the time between them is treated as missing and is not counted in any range. The default is 20 minutes.', 'settings.coverageWarn': 'Low-coverage warning level (%)', 'settings.coverageWarnHint': 'If coverage is below this percentage, the note “Few readings in this period. Interpret with caution.” is shown. This is not a clinical threshold.', 'settings.analysisSave': 'Save analysis settings', 'settings.analysisSaved': 'Analysis settings saved.', 'settings.analysisInvalid': 'Check the values: gap limit must be 5–180 minutes, warning level 0–100%, and overnight start and end must differ.',
    'settings.lockTitle': 'Privacy and app lock', 'settings.lockIntro': 'The optional lock encrypts the data on your device with your PIN or passphrase (WebCrypto: PBKDF2 + AES-GCM).', 'settings.lockHonest': 'This protects against casual access on a shared or lost phone; it does not give full security against a determined attacker. If you forget your PIN or passphrase, the data cannot be recovered. Consider exporting a JSON backup before enabling the lock.', 'settings.lockEnable': 'Turn on app lock', 'settings.lockEnabled': 'App lock is on', 'settings.lockDisable': 'Turn off app lock', 'settings.lockNow': 'Lock now', 'settings.lockChange': 'Change PIN / passphrase', 'settings.lockSetupTitle': 'Turn on app lock', 'settings.lockNewPin': 'New PIN or passphrase (at least 4 characters)', 'settings.lockConfirmPin': 'Enter the new PIN or passphrase again', 'settings.lockCurrentPin': 'Current PIN or passphrase', 'settings.lockEnableBtn': 'Turn on lock and start encrypting', 'settings.lockDisableBtn': 'Turn off lock', 'settings.lockChangeBtn': 'Change PIN / passphrase', 'settings.lockPinShort': 'Enter at least 4 characters.', 'settings.lockPinMismatch': 'The PINs or passphrases do not match.', 'settings.lockWrong': 'The current PIN or passphrase is wrong.', 'settings.lockEnabledToast': 'App lock is on. Your data is now encrypted on this device.', 'settings.lockDisabledToast': 'App lock is off. Your data is now stored without encryption.', 'settings.lockChangedToast': 'PIN or passphrase changed.', 'settings.lockNoCrypto': 'This browser or connection does not support WebCrypto encryption. App lock is unavailable. Open the app over GitHub Pages (HTTPS) or localhost.', 'settings.lockBackupSuggestion': 'Would you like to export a backup before turning on the lock?', 'settings.lockAutoTime': 'Auto-lock after inactivity', 'settings.lockAutoHint': 'The app locks if it is not used for this long. 0 = auto-lock off.', 'settings.lockAutoSaved': 'Auto-lock time saved.', 'settings.lockMinutes.none': 'Auto-lock off', 'settings.lockMinutesUnit': '{n} minutes', 'settings.lockBackupBtn': 'Download JSON backup first', 'settings.lockBusy': 'Preparing the encryption key… this can take a few seconds.',
    'settings.sampleTitle': 'Sample data', 'settings.sampleBody': 'Load about 60 days of fictional CGM data with a fictional EDD and a fictional range profile to preview every chart. While sample data is loaded, charts show sample data only; your real readings are not deleted or mixed in. Remove it in one tap.', 'settings.sampleLoad': 'Load sample data', 'settings.sampleReload': 'Refresh sample data', 'settings.sampleConfirm': 'Load sample data? Until you remove it, charts show fictional sample data only. Your real readings are not deleted.', 'settings.sampleRemovedToast': 'Sample data removed. Your real data is shown again.', 'settings.sampleRealNote': 'Your real readings are not deleted; they appear again when you remove the sample data.', 'settings.sampleActiveNote': 'Sample data is active. The real profiles and readings below are not used in statistics.',
    'settings.resetTitle': 'Reset to defaults', 'settings.resetBody': 'This deletes everything, including settings, range profiles, pregnancy information, readings and notes. It cannot be undone.', 'settings.resetBtn': 'Reset to defaults', 'settings.resetDone': 'The app was reset to defaults.',
    'settings.aboutTitle': 'About this app', 'settings.aboutBody': 'SokeriPregnant is a visualization tool that helps people with type 1 diabetes in pregnancy see their own glucose data. It is not a medical device; it does not diagnose, recommend treatment, calculate insulin doses or predict pregnancy outcomes. It does not interpret ketones, blood pressure or any other clinical value; it tracks glucose only.', 'settings.aboutData': 'SokeriPregnant sends no data anywhere. There are no cookies, no third parties and no fingerprinting. You are not asked for your name or email. Data is stored in your browser’s IndexedDB store (or localStorage as a fallback).', 'settings.aboutStorage': 'Storage mode: {mode}', 'settings.storage.idb': 'IndexedDB', 'settings.storage.ls': 'localStorage (fallback)', 'settings.storage.unavailable': 'Storage is unavailable; data is kept in memory for this session and will be lost when the page closes.', 'settings.installHint': 'Install: use “Install app” or “Add to Home screen” in your browser menu. After installation the app works offline.', 'settings.version': 'Version {v}',

    'banner.storageCorrupt': 'Saved data could not be read. The app started with empty data; nothing was deleted. When you save something new, the damaged record will be replaced.', 'banner.storageUnavailable': 'Persistent storage is not available in this browser. Data is kept for this session only.', 'banner.dismiss': 'Understood',
    'toast.storageError': 'Data could not be saved. Device storage may be full or the browser may be blocking storage.', 'toast.saved': 'Saved.',
    'chart.hiddenAria': 'Chart hidden because hide numbers is on.', 'chart.stackAria': 'Range distribution: {below} below range, {inRange} in range, {above} above range.', 'chart.weekAria': 'Gestational week {week}: {inRange} in range, {below} below range, {above} above range.', 'chart.weekNoData': 'Gestational week {week}: not enough data.', 'chart.agpAria': 'Ambulatory glucose profile. {summary}', 'chart.yAxis': 'Glucose ({unit})',
    'sample.profileName': 'Sample profile (fictional)',
    'source.cgm': 'CGM', 'source.fingerstick': 'Fingerstick', 'source.other': 'Other', 'source.sample': 'Sample CGM', 'profile.deleted': 'Range profile deleted.', 'csv.colOption': 'Column {n}: {name}', 'csv.status.duplicate': 'Skipped: duplicate reading',
    'import.err.notObject': 'The file is not a SokeriPregnant backup.', 'import.err.app': 'This file is not marked as a SokeriPregnant backup.', 'import.err.version': 'This backup version is not supported by this app.', 'import.err.generic': 'The backup contains an invalid field.', 'import.err.settings': 'The settings in the backup are invalid.', 'import.err.readings': 'The readings list in the backup could not be read.', 'import.err.reading': 'Reading {n} is invalid.', 'import.err.readingTime': 'Reading {n} has an invalid time.', 'import.err.readingValue': 'Reading {n} has a glucose value outside 20–600 mg/dL or is invalid.', 'import.err.readingSource': 'Reading {n} has an invalid source.', 'import.err.profiles': 'The range profiles in the backup could not be read.', 'import.err.profile': 'Range profile {n} is invalid.', 'import.err.tooLarge': 'The file is too large or contains too many records.', 'import.err.json': 'The file is not valid JSON.', 'import.err.encryptedBackup': 'This encrypted backup file is incomplete or damaged. The app could not import it.',
    'convention.err.format': 'Use weeks + days, for example 13w6d.', 'convention.err.firstTooEarly': 'The first trimester must end at 1w0d or later.', 'convention.err.order': 'The end of the second trimester must be after the end of the first.', 'convention.err.secondTooLate': 'The second trimester can end no later than 41w6d.'
  };

  const LANGUAGES = [
    { code: 'en', name: 'English', locale: 'en-GB', dir: 'ltr' },
    { code: 'tr', name: 'Türkçe', locale: 'tr-TR', dir: 'ltr' },
    { code: 'es', name: 'Español', locale: 'es-ES', dir: 'ltr' },
    { code: 'fr', name: 'Français', locale: 'fr-FR', dir: 'ltr' },
    { code: 'de', name: 'Deutsch', locale: 'de-DE', dir: 'ltr' },
    { code: 'ar', name: 'العربية', locale: 'ar', dir: 'rtl' }
  ];
  const DEFAULT_LANG = 'en';
  const CODES = LANGUAGES.map((l) => l.code);

  const EXTRA = extra || {};
  if (typeof require === 'function') {
    ['es', 'fr', 'de', 'ar'].forEach((code) => {
      if (!EXTRA[code]) { try { EXTRA[code] = require('./i18n-' + code + '.js'); } catch (e) { EXTRA[code] = {}; } }
    });
  }

  const I18N = { en: EN, tr: TR, es: EXTRA.es || {}, fr: EXTRA.fr || {}, de: EXTRA.de || {}, ar: EXTRA.ar || {} };
  const LOCALES = {};
  LANGUAGES.forEach((l) => { LOCALES[l.code] = l.locale; });

  function isLang(lang) { return typeof lang === 'string' && CODES.indexOf(lang) >= 0; }
  function languages() { return LANGUAGES.map((l) => Object.assign({}, l)); }
  function languageName(code) { const l = LANGUAGES.find((x) => x.code === code); return l ? l.name : ''; }
  function dir(lang) { const l = LANGUAGES.find((x) => x.code === lang); return l && l.dir === 'rtl' ? 'rtl' : 'ltr'; }

  function t(lang, key, params) {
    if (typeof key === 'string' && key.indexOf('settings.lang.') === 0) {
      const name = languageName(key.slice('settings.lang.'.length));
      if (name) return name;
    }
    const table = I18N[lang] || I18N[DEFAULT_LANG];
    let s = table[key];
    if (s === undefined) s = I18N[DEFAULT_LANG][key];
    if (s === undefined) s = I18N.tr[key];
    if (s === undefined) return key;
    if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (params[k] !== undefined && params[k] !== null ? String(params[k]) : m));
    return s;
  }
  function locale(lang) { return LOCALES[lang] || LOCALES[DEFAULT_LANG]; }
  function isHidden(lang) { return lang === 'hidden'; }
  function num(lang, n, decimals) {
    if (n === null || n === undefined || !Number.isFinite(Number(n))) return '–';
    const d = decimals || 0;
    try { return new Intl.NumberFormat(locale(lang), { minimumFractionDigits: d, maximumFractionDigits: d }).format(Number(n)); }
    catch (e) { return Number(n).toFixed(d); }
  }
  function pct(lang, n, decimals, hide) {
    if (hide) return '•••';
    if (n === null || n === undefined || !Number.isFinite(Number(n))) return '–';
    const s = num(lang, n, decimals || 0);
    return lang === 'tr' ? '%' + s : s + '%';
  }
  function unit(lang, u) { return u === 'mmol/L' ? 'mmol/L' : 'mg/dL'; }
  function glucose(lang, u, mgdl, hide, opts) {
    if (hide) return '•••';
    if (mgdl === null || mgdl === undefined || !Number.isFinite(Number(mgdl))) return '–';
    const conv = u === 'mmol/L' ? Number(mgdl) / 18.016 : Number(mgdl);
    return num(lang, conv, u === 'mmol/L' ? 1 : 0);
  }
  function glucoseWithUnit(lang, u, mgdl, hide) { return glucose(lang, u, mgdl, hide) + ' ' + unit(lang, u); }
  function ymdDate(ymd) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ''))) return null;
    const [y, m, d] = ymd.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  function formatDate(lang, ymd, style) {
    const d = typeof ymd === 'number' ? new Date(ymd) : ymdDate(ymd);
    if (!d || Number.isNaN(d.getTime())) return '–';
    const opt = style === 'monthYear' ? { month: 'long', year: 'numeric' }
      : style === 'long' ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
      : style === 'short' ? { day: 'numeric', month: 'short' }
      : style === 'weekdayShort' ? { weekday: 'short' }
      : { day: 'numeric', month: 'short', year: 'numeric' };
    try { return new Intl.DateTimeFormat(locale(lang), opt).format(d); } catch (e) { return String(ymd); }
  }
  function formatTime(lang, ts, seconds) {
    try { return new Intl.DateTimeFormat(locale(lang), { hour: '2-digit', minute: '2-digit', hour12: false, ...(seconds ? { second: '2-digit' } : {}) }).format(new Date(ts)); }
    catch (e) { return new Date(ts).toTimeString().slice(0, 5); }
  }
  function formatDateTime(lang, ts) {
    const d = new Date(ts);
    return formatDate(lang, d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')) + ' ' + formatTime(lang, ts);
  }
  function hmLabel(hm) { return typeof hm === 'string' ? hm : '00:00'; }
  function listNames(items, lang) {
    const arr = items || [];
    if (!arr.length) return '';
    if (arr.length === 1) return arr[0];
    return arr.join(lang === 'tr' ? ', ' : ', ');
  }

  return { I18N, LANGUAGES, DEFAULT_LANG, isLang, languages, languageName, dir, t, locale, num, pct, unit, glucose, glucoseWithUnit, formatDate, formatTime, formatDateTime, hmLabel, listNames };
});
