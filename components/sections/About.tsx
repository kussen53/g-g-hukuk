import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export function About() {
  return (
    <section id="hakkimizda" className="py-32 bg-secondary/30 relative overflow-hidden">
      {/* Decorative large background text */}
      <div className="absolute -left-[10%] top-20 text-[12rem] font-serif font-bold text-muted/10 pointer-events-none select-none tracking-tighter z-0 hidden lg:block">
        G&G HUKUK
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="relative group mx-auto md:mx-0 w-full max-w-md">
            {/* Artistic backdrop offset */}
            <div className="absolute -inset-4 bg-accent/10 rounded-2xl transform rotate-2 group-hover:rotate-1 transition-transform duration-500" />
            <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-[var(--shadow-prominent)]">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1200&auto=format&fit=crop"
                alt="Avukat Yusuf Güneri"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-8">
                <div className="text-white">
                  <h3 className="font-heading text-2xl font-bold mb-1">Av. Yusuf Güneri</h3>
                  <p className="text-white/80 font-medium">Kurucu Avukat</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="h2 mb-6">Hukuki Süreçlerinizde<br/><span className="text-accent italic font-serif">Güvenilir</span> Rehberiniz</h2>
            
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Kartal'da yerleşik G&G Hukuk Bürosu olarak, müvekkillerimizin hukuki sorunlarına ezber bozan, stratejik ve kalıcı çözümler üretiyoruz. Amacımız, sizi hukuki labirentlerde yalnız bırakmamaktır.
            </p>
            
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Her dosyanın arkasında bir insan hayatı yattığının bilincindeyiz. Şeffaf iletişim, ulaşılabilirlik ve dürüstlük, büromuzun sarsılmaz temel taşlarıdır.
            </p>
            
            <ul className="space-y-4 mb-10">
              {['Şeffaf ve sürekli bilgilendirme', 'Sonuç odaklı hukuki stratejiler', 'Ulaşılabilirlik ve empati', 'Gizlilik ve meslek etiğine tam bağlılık'].map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="bg-accent/10 p-1 rounded-full">
                    <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
                  </div>
                  <span className="font-medium text-foreground/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-6 border-t border-border">
              <p className="font-heading text-xl italic text-muted-foreground">
                "Haklarınızı savunmak bizim görevimiz, huzurunuz bizim başarımızdır."
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
