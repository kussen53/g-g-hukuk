import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          
          {/* Brand & Address */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex flex-col gap-1">
              <span className="font-heading text-2xl font-bold tracking-tight">G&G Hukuk Bürosu</span>
              <span className="text-sm text-primary-foreground/80">Av. Yusuf Güneri</span>
            </Link>
            <address className="not-italic text-sm text-primary-foreground/80 leading-relaxed mt-2">
              Soğanlık Yeni, Baltacı Mehmet Paşa Sk.<br />
              No:4 Ac Moment A blok Kat:13 D:145<br />
              34862 Kartal/İstanbul, Türkiye
            </address>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-semibold text-lg">Hızlı Bağlantılar</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#hizmetlerimiz" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Çalışma Alanlarımız</Link>
              <Link href="#hakkimizda" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Hakkımızda</Link>
              <Link href="#iletisim" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">İletişim & Konum</Link>
              <Link href="#sss" className="text-sm text-primary-foreground/80 hover:text-accent transition-colors">Sıkça Sorulan Sorular</Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading font-semibold text-lg">İletişim</h4>
            <div className="flex flex-col gap-2 text-sm text-primary-foreground/80">
              <a href="tel:05324578158" className="hover:text-accent transition-colors flex items-center gap-2">
                0532 457 81 58
              </a>
              <a href="mailto:info@gghukuk.placeholder" className="hover:text-accent transition-colors flex items-center gap-2">
                info@gghukuk.placeholder
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/10 pt-8 mt-12 text-sm text-muted-foreground/60">
          <p className="mb-6 text-center text-xs leading-relaxed max-w-4xl mx-auto opacity-70">
            Yasal Uyarı: Bu web sitesinde yer alan bilgiler Türkiye Barolar Birliği'nin Meslek Kuralları ve Reklam Yasağı Yönetmeliği'ne uygun olarak tasarlanmıştır. Sitedeki hiçbir bilgi avukat-müvekkil ilişkisi kurmaz, hukuki mütalaa veya tavsiye niteliği taşımaz. Hukuki sorunlarınız için mutlaka uzman bir avukata danışmanız önerilir.
          </p>
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p>© {new Date().getFullYear()} G&G Hukuk Bürosu. Tüm Hakları Saklıdır.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-primary-foreground transition-colors">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">Kullanım Koşulları</Link>
          </div>
        </div>
      </div>
      </div>
    </footer>
  );
}
