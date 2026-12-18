export type Lang = "en" | "tr";

export const LANGS: Lang[] = ["en"];

export type ReportCopy = {
  kicker: string;
  meta: string;
  ledgerTitle: string;
  ledgerTool: string;
  flow: string;
  runLabel: string;
  rows: { n: string; label: string }[];
  entries: string[];
};

export type Work = {
  no: string;
  name: string;
  status: string;
  tone: "live" | "wip";
  tag: string;
  body: string;
  /** which visual engine draws the case */
  visual: "vault" | "protocol";
  /** labels for the case toggle on the vault canvas: open / closed */
  seal?: string;
  open?: string;
  /** makes the whole case card a link when set */
  caseHref?: string;
  caseCursor?: string;
  ctaPrimary?: string;
  ctaPrimaryHref?: string;
  ctaSecondary?: string;
  ctaSecondaryHref?: string;
  /** data behind the protocol report visual */
  report?: ReportCopy;
};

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
  workLead: string;
  works: Work[];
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
        body: "There is no premium tier where privacy gets better. No telemetry switch waiting in the settings. No account we ask you to make so we can count you. Whether a work is an app, a protocol or a model, privacy is the baseline, not an upgrade.",
      },
      {
        title: "We say what our work cannot do as loudly as what it can.",
        body: "Every work states its limits before you rely on it — what it does not protect, what it cannot recover, what it cannot prove. A studio that is honest only about its strengths is selling something.",
      },
      {
        title: "Every work here is built so that leaving is easy.",
        body: "Your data stays in formats you can read without us. What can be self-hosted runs on your own machine. Specifications and code are public, so anyone can fork them. Stop trusting us and walk away with everything.",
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
      "Open source end to end — code, specification, build pipeline. There is no better version behind a door.",
      "No telemetry. Not in any build, not ever, not even in aggregate.",
      "No hidden collection. Nothing leaves your device unless you chose to send it.",
      "No lock-in. Files stay in formats anyone can read; standards stay open to implement.",
      "Self-hostable or offline-capable, or it does not ship.",
      "No identity gate. Use the work without an account or an email address.",
      "No toll on what runs on your own machine. Paid work is a service you ask for, never access to what you already have.",
      "No venture capital. No acquisition as an exit.",
      "Claims come with evidence — a source, a record or a measurement — or we do not make them.",
    ],
    workLead: "One is out. One is being built in the open.",
    works: [
      {
        no: "Work 001",
        name: "myne",
        status: "Source available",
        tone: "live",
        tag: "Encrypted markdown notes. The first work in the studio.",
        body: "An open-source notes app where your files stay plain markdown after decryption, where backlinks and graph are first-class, where signup takes no email, and where sync is a server you run yourself.",
        visual: "vault",
        seal: "Seal",
        open: "Open",
        caseHref: "https://myne.md",
        caseCursor: "Open myne.md",
        ctaPrimary: "Build from source",
        ctaPrimaryHref: "https://github.com/myne-md/myne",
        ctaSecondary: "Visit myne.md",
        ctaSecondaryHref: "https://myne.md",
      },
      {
        no: "Work 002",
        name: "Open Training Protocol",
        status: "In progress",
        tone: "wip",
        tag: "An open standard for training transparency. v0.1 draft.",
        body: "OTP records what a training run took — data sources and licences, human labour, compute and environmental cost, evaluations, release, governance — as machine-readable manifests, and turns them into an auditable transparency report. An open specification, a reference pipeline, and a small reference model trained through it end to end.",
        visual: "protocol",
        ctaPrimary: "Follow the work",
        ctaPrimaryHref: "https://github.com/Open-Software-Studio",
        report: {
          kicker: "Transparency report",
          meta: "OTP v0.1 · Draft",
          ledgerTitle: "Evidence ledger",
          ledgerTool: "ttp validate",
          flow: "manifests → evidence → report",
          runLabel: "Run report",
          rows: [
            { n: "01", label: "Data sources & licences" },
            { n: "02", label: "Human labour" },
            { n: "03", label: "Compute & environment" },
            { n: "04", label: "Model & evaluation" },
            { n: "05", label: "Release & policy" },
            { n: "06", label: "Governance" },
            { n: "07", label: "Annexes & mappings" },
          ],
          entries: [
            "data.sources",
            "data.licences",
            "labour.hours",
            "compute.gpu_hours",
            "energy.kwh",
            "carbon.kgco2e",
            "eval.benchmarks",
            "release.channels",
            "governance.oversight",
          ],
        },
      },
    ],
    close:
      "Work 001 is public. Work 002 is on its way to the same standard — and if we ever break it, the source is public and you will be able to say so.",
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
      "A studio for software that is open in the light and private by default. Work 001: myne, encrypted markdown notes. Work 002: Open Training Protocol, in progress.",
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
        body: "Şifrelemenin daha iyi olduğu bir üst paket yok. Ayarlarda bekleyen bir telemetri anahtarı yok. Sizi sayabilmek için açmanızı istediğimiz bir hesap yok. İster uygulama, ister protokol, ister model olsun, gizlilik bir yükseltme değil; başlangıç noktasıdır.",
      },
      {
        title: "İşimizin yapamadıklarını, yapabildikleri kadar yüksek sesle söylüyoruz.",
        body: "Her iş, ona güvenmeden önce sınırlarını söyler — neyi korumadığını, neyi kurtaramadığını, neyi kanıtlayamadığını. Yalnızca güçlü yanları konusunda dürüst olan bir stüdyo, bir şey satıyordur.",
      },
      {
        title: "Buradaki her iş, gitmeyi kolaylaştırmak için kuruluyor.",
        body: "Verileriniz biz olmadan da okuyabileceğiniz biçimlerde kalır. Kendi sunucunuzda çalışabilen şey kendi makinenizde çalışır. Şartnameler ve kaynak kod açıktır; herkes çatallayabilir. Bize güvenmeyi bırakın, her şeyi alıp gidin.",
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
      "Baştan sona açık kaynak — kod, şartname, derleme hattı. Kapının arkasında daha iyi bir sürüm yok.",
      "Telemetri yok. Hiçbir sürümde, hiçbir zaman, toplu halde bile.",
      "Gizli toplama yok. Siz göndermeyi seçmedikçe cihazınızdan hiçbir şey çıkmaz.",
      "Kilitlenme yok. Dosyalar herkesin okuyabileceği biçimlerde kalır; standartlar herkesin uygulayabileceği şekilde açık kalır.",
      "Kendi başına çalışır. Kendi sunucunuzda ya da çevrimdışı çalışamıyorsa yayınlanmaz.",
      "Kimlik kapısı yok. İşi hesap açmadan ya da e-posta vermeden kullanabilirsiniz.",
      "Kendi makinenizde çalışan şeye geçiş ücreti yok. Ücretli iş, istediğiniz bir hizmettir; zaten sahip olduğunuz erişimin bedeli değil.",
      "Risk sermayesi yok. Çıkış olarak satın alınma yok.",
      "İddialar kanıtla gelir — bir kaynak, bir kayıt ya da bir ölçüm — yoksa o iddiayı kurmayız.",
    ],
    workLead: "Biri yayında. Biri açıkta geliştiriliyor.",
    works: [
      {
        no: "İş 001",
        name: "myne",
        status: "Kaynak açık",
        tone: "live",
        tag: "Şifreli markdown notlar. Stüdyonun ilk işi.",
        body: "Çözüldükten sonra dosyalarınızın düz markdown olarak kaldığı, geri bağlantıların ve grafiğin birinci sınıf olduğu, kaydın e-posta istemediği ve eşitlemenin kendi çalıştırdığınız bir sunucu olduğu açık kaynak not uygulaması.",
        visual: "vault",
        seal: "Mühürle",
        open: "Aç",
        caseHref: "https://myne.md",
        caseCursor: "myne.md'yi aç",
        ctaPrimary: "Kaynaktan derle",
        ctaPrimaryHref: "https://github.com/myne-md/myne",
        ctaSecondary: "myne.md'yi ziyaret et",
        ctaSecondaryHref: "https://myne.md",
      },
      {
        no: "İş 002",
        name: "Open Training Protocol",
        status: "Yapım aşamasında",
        tone: "wip",
        tag: "Eğitim şeffaflığı için açık bir standart. Taslak v0.1.",
        body: "OTP, bir eğitim çalışmasının neye mal olduğunu — veri kaynakları ve lisansları, insan emeği, hesaplama ve çevresel maliyet, değerlendirmeler, yayın ve yönetişim — makine okunur manifestler olarak kaydeder ve bunları denetlenebilir bir şeffaflık raporuna dönüştürür. Açık bir şartname, bir referans boru hattı ve bununla uçtan uca eğitilmiş küçük bir referans model.",
        visual: "protocol",
        ctaPrimary: "İşi takip et",
        ctaPrimaryHref: "https://github.com/Open-Software-Studio",
        report: {
          kicker: "Şeffaflık raporu",
          meta: "OTP v0.1 · Taslak",
          ledgerTitle: "Kanıt kütüğü",
          ledgerTool: "ttp validate",
          flow: "manifest → kanıt → rapor",
          runLabel: "Raporu çalıştır",
          rows: [
            { n: "01", label: "Veri kaynakları ve lisanslar" },
            { n: "02", label: "İnsan emeği" },
            { n: "03", label: "Hesaplama ve çevre" },
            { n: "04", label: "Model ve değerlendirme" },
            { n: "05", label: "Yayın ve politika" },
            { n: "06", label: "Yönetişim" },
            { n: "07", label: "Ekler ve eşlemeler" },
          ],
          entries: [
            "data.sources",
            "data.licences",
            "labour.hours",
            "compute.gpu_hours",
            "energy.kwh",
            "carbon.kgco2e",
            "eval.benchmarks",
            "release.channels",
            "governance.oversight",
          ],
        },
      },
    ],
    close:
      "İş 001 herkese açık. İş 002 aynı ölçüte doğru ilerliyor — ve bu ölçütü bir gün bozarsak kaynak açık, bunu söyleyebilirsiniz.",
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
      "Işıkta açık, varsayılan olarak mahrem yazılımlar için bir stüdyo. İş 001: myne, şifreli markdown notlar. İş 002: Open Training Protocol, yapım aşamasında.",
  },
};
