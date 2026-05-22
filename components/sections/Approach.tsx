import { CheckCircle2 } from "lucide-react";

const points = [
  {
    title: "Yerel Bilgi, Küresel Standartlar",
    description: "Kartal'ın yerel dinamiklerine hakimiyetimizi, evrensel hukuk ilkeleri ve yüksek standartlarla birleştiriyoruz."
  },
  {
    title: "Açık İletişim, Hızlı Çözümler",
    description: "Karmaşık hukuki terimleri anlaşılır kılıyor, sürecin her aşamasında sizi bilgilendiriyoruz."
  },
  {
    title: "Müvekkil Odaklı Stratejiler",
    description: "Her dava benzersizdir. Size özel, haklarınızı maksimum düzeyde koruyan stratejiler geliştiriyoruz."
  }
];

export function Approach() {
  return (
    <section id="yaklasimimiz" className="py-24 bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="h2 text-foreground mb-6">Kartal'da Güvenilir Rehberiniz: Yaklaşımımız</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Hukuki süreçlerin stresli ve karmaşık olabileceğinin farkındayız. G&G Hukuk Bürosu olarak, salt yasal temsilin ötesine geçiyor; size güven, şeffaflık ve çözüm odaklı bir ortaklık sunuyoruz.
            </p>
            <div className="space-y-6">
              {points.map((point, idx) => (
                <div key={idx} className="flex gap-4">
                  <CheckCircle2 className="h-6 w-6 text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading text-xl font-semibold mb-2">{point.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-[var(--shadow-prominent)] relative">
               <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
               <img 
                 src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=1000&auto=format&fit=crop" 
                 alt="G&G Hukuk Bürosu Kartal Ofis Yaklaşımımız" 
                 className="object-cover w-full h-full"
               />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
