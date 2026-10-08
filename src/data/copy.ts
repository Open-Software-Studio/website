export type Lang = "en" | "tr";

export const LANGS: Lang[] = ["en"];

export type Copy = {
  htmlLang: string;
  brand: string;
  brandSuffix: string;
  hero: string;
  heroSub: string;
  scrollHint: string;
  clockLabel: string;
  manifestoTitle: string;
  manifesto: { title: string; body: string }[];
  standardTitle: string;
  standardLead: string;
  standard: string[];
  workNo: string;
  workName: string;
  workTag: string;
  workBody: string;
  ctaPrimary: string;
  ctaPrimaryHref: string;
  ctaSecondary: string;
  ctaSecondaryHref: string;
  caseCursor: string;
  caseSeal: string;
  caseOpen: string;
  close: string;
  navManifesto: string;
  navStandard: string;
  navWork: string;
  navConnect: string;
  navSource: string;
  connectTitle: string;
  connectLead: string;
  pgpTitle: string;
  pgpNote: string;
  pgpMissing: string;
  footerNote: string;
  metaTitle: string;
  metaDescription: string;
};

export const copy: Record<Lang, Copy> = {
  en: {
    htmlLang: "en",
    brand: "opensoftware",
    brandSuffix: ".studio",
    hero: "Software that keeps its mouth shut.",
    heroSub:
      "Open in the light, private by default. We build tools that do not phone home, do not rent themselves back to you, and do not hold your files hostage.",
    scrollHint: "Scroll",
    clockLabel: "Local time",
    manifestoTitle: "Manifesto",
    manifesto: [
      {
        title: "Privacy is not a feature we sell. It is the thing itself.",
        body: "There is no premium tier where the encryption gets better. No telemetry waiting for you to find the switch. No account we ask you to make so we can count you. The vault is encrypted because that is what a vault is.",
      },
      {
        title: "We say what our software cannot do as loudly as what it can.",
        body: "If losing your password means losing your notes, you hear it before you type the first one — not in a help article afterwards. A studio that is honest only about its strengths is selling something.",
      },
      {
        title: "Every work here is built so that leaving is easy.",
        body: "Your files are yours, in a format you already read. The server is something you can run yourself. Stop trusting us and self-host. Stop using us and walk away with everything.",
      },
      {
        title: "We take no venture capital, and we are not building toward a sale.",
        body: "A privacy company that raises money against a growth promise makes a trade it cannot unwind: eventually the data pays for it. We would rather be small, slow, and still here in ten years.",
      },
      {
        title: "Beauty is not decoration. It is respect.",
        body: "Software that looks like an afterthought treats its user like one. Every surface here is drawn rather than assembled, because a tool you live inside for hours owes you something worth looking at.",
      },
    ],
    standardTitle: "The standard",
    standardLead:
      "Every work in this studio is held to the same list. It is not a roadmap; it is a filter.",
    standard: [
      "Open source end to end — client, server, protocol, build pipeline. There is no better build behind a door.",
      "No telemetry. Not in any build, not ever, not even in aggregate.",
      "Nothing leaves your device unless you named where it goes.",
      "No proprietary format. Your files stay readable without us.",
      "Self-hostable, or it does not ship.",
      "No email at signup. No email recovery.",
      "No payment for what already runs on your own machine.",
      "No venture capital. No acquisition as an exit.",
    ],
    workNo: "Work 001",
    workName: "myne",
    workTag: "Encrypted markdown notes. The first work in the studio.",
    workBody:
      "The only open-source notes app where your files stay plain markdown after decryption, where backlinks and graph are first-class, where signup takes no email, and where the same code runs on our sync or on your own server.",
    ctaPrimary: "Download myne",
    ctaPrimaryHref: "https://myne.md/download",
    ctaSecondary: "Read the source",
    ctaSecondaryHref: "https://github.com/myne-md",
    caseCursor: "Open myne",
    caseSeal: "Seal",
    caseOpen: "Open",
    close:
      "Work 001 is out. The rest are being built to the same standard — and if we ever break it, the source is public and you will be able to say so.",
    navManifesto: "Manifesto",
    navStandard: "Standard",
    navWork: "Work",
    navConnect: "Connect",
    navSource: "Source",
    connectTitle: "Connect",
    connectLead: "Follow the work, or reach us on a channel we actually run. No forms, no trackers — just people.",
    pgpTitle: "PGP key",
    pgpNote: "Encrypted mail welcome. Verify the fingerprint before trusting it.",
    pgpMissing: "Public key not published yet.",
    footerNote: "No cookies. No analytics. No third-party requests.",
    metaTitle: "opensoftware.studio — software that keeps its mouth shut",
    metaDescription:
      "A studio for software that is open in the light and private by default. Work 001: myne, encrypted markdown notes.",
  },

  tr: {
    htmlLang: "tr",
    brand: "opensoftware",
    brandSuffix: ".studio",
    hero: "Susmayı bilen yazılım.",
    heroSub:
      "Işıkta açık, varsayılan olarak mahrem. Arka planda veri göndermeyen, kendini size geri kiralamayan ve dosyalarınızı rehin almayan araçlar kuruyoruz.",
    scrollHint: "Kaydır",
    clockLabel: "Yerel saat",
    manifestoTitle: "Manifesto",
    manifesto: [
      {
        title: "Gizlilik sattığımız bir özellik değil. Şeyin kendisi.",
        body: "Şifrelemenin daha iyi olduğu bir üst paket yok. Siz ayarı bulana kadar bekleyen bir telemetri yok. Sizi sayabilmek için açmanızı istediğimiz bir hesap yok. Kasa şifreli, çünkü kasa dediğin şey budur.",
      },
      {
        title: "Yazılımımızın yapamadıklarını, yapabildikleri kadar yüksek sesle söylüyoruz.",
        body: "Şifrenizi kaybetmek notlarınızı kaybetmek anlamına geliyorsa, bunu ilk harfi yazmadan duyuyorsunuz — sonradan bir yardım sayfasında değil. Yalnızca güçlü yanları konusunda dürüst olan bir stüdyo, bir şey satıyordur.",
      },
      {
        title: "Buradaki her iş, gitmeyi kolaylaştırmak için kuruluyor.",
        body: "Dosyalarınız sizin; zaten okuduğunuz bir biçimde. Sunucu, kendinizin çalıştırabileceği bir şey. Bize güvenmeyi bırakın, kendi sunucunuza kurun. Kullanmayı bırakın, her şeyi alıp gidin.",
      },
      {
        title: "Risk sermayesi almıyoruz ve bir satışa doğru çalışmıyoruz.",
        body: "Büyüme vaadiyle para toplayan bir gizlilik şirketi, geri alınamayacak bir takas yapar: faturayı eninde sonunda veriler öder. Biz küçük, yavaş ve on yıl sonra hâlâ burada olmayı tercih ediyoruz.",
      },
      {
        title: "Güzellik süs değil; saygıdır.",
        body: "Ardından düşünülmüş gibi görünen yazılım, kullanıcısını da öyle görür. Buradaki her yüzey çizildi, bir araya getirilmedi — çünkü saatler geçirdiğiniz bir araç, bakması keyifli bir şeye borçlu.",
      },
    ],
    standardTitle: "Ölçüt",
    standardLead:
      "Bu stüdyodaki her iş aynı listeye tabi. Bu bir yol haritası değil; bir filtre.",
    standard: [
      "Baştan sona açık kaynak — istemci, sunucu, protokol, derleme hattı. Kapının arkasında daha iyi bir sürüm yok.",
      "Telemetri yok. Hiçbir sürümde, hiçbir zaman, toplu halde bile.",
      "Nereye gittiğini siz söylemedikçe cihazınızdan hiçbir şey çıkmaz.",
      "Kapalı biçim yok. Dosyalarınız biz olmadan da okunur kalır.",
      "Kendi sunucunuzda çalıştırılamıyorsa yayınlanmaz.",
      "Kayıtta e-posta yok. E-postayla kurtarma yok.",
      "Kendi makinenizde çalışan şey için ödeme yok.",
      "Risk sermayesi yok. Çıkış olarak satın alınma yok.",
    ],
    workNo: "İş 001",
    workName: "myne",
    workTag: "Şifreli markdown notlar. Stüdyonun ilk işi.",
    workBody:
      "Çözüldükten sonra dosyalarınızın düz markdown olarak kaldığı, geri bağlantıların ve grafiğin birinci sınıf olduğu, kaydın e-posta istemediği ve aynı kodun bizim eşitleme sunucumuzda ya da kendi sunucunuzda çalıştığı tek açık kaynak not uygulaması.",
    ctaPrimary: "myne'i indir",
    ctaPrimaryHref: "https://myne.md/download",
    ctaSecondary: "Kaynak kodu oku",
    ctaSecondaryHref: "https://github.com/myne-md",
    caseCursor: "myne'i aç",
    caseSeal: "Mühürle",
    caseOpen: "Aç",
    close:
      "İş 001 yayında. Kalanlar aynı ölçütle geliştiriliyor — ve bu ölçütü bir gün bozarsak kaynak açık, bunu söyleyebilirsiniz.",
    navManifesto: "Manifesto",
    navStandard: "Ölçüt",
    navWork: "İş",
    navConnect: "İletişim",
    navSource: "Kaynak",
    connectTitle: "İletişim",
    connectLead: "İşi takip edin ya da bizzat işlettiğimiz bir kanaldan bize ulaşın. Form yok, izleyici yok — sadece insanlar.",
    pgpTitle: "PGP anahtarı",
    pgpNote: "Şifreli e-posta memnuniyetle. Parmak izini güvenmeden önce doğrulayın.",
    pgpMissing: "Genel anahtar henüz yayınlanmadı.",
    footerNote: "Çerez yok. Analitik yok. Üçüncü taraf isteği yok.",
    metaTitle: "opensoftware.studio — susmayı bilen yazılım",
    metaDescription:
      "Işıkta açık, varsayılan olarak mahrem yazılımlar için bir stüdyo. İş 001: myne, şifreli markdown notlar.",
  },
};
