import { Scale, HeartHandshake, Briefcase, ArrowRight } from "lucide-react";
import Image from "next/image";

const offerings = [
  {
    title: "Ceza Hukuku",
    description: "Soruşturma ve kovuşturma aşamalarında özgürlüğünüzü ve haklarınızı savunan titiz ceza müdafiiliği.",
    icon: Scale,
    image: "/images/criminal.png"
  },
  {
    title: "Aile ve Boşanma Hukuku",
    description: "Çekişmeli boşanma, nafaka, velayet ve mal paylaşımı süreçlerinde yanınızdayız.",
    icon: HeartHandshake,
    image: "/images/family.png"
  },
  {
    title: "İş ve Sosyal Güvenlik Hukuku",
    description: "Kıdem tazminatı, işe iade davaları ve iş kazalarından doğan hak kayıplarında uzman vekil.",
    icon: Briefcase,
    image: "/images/labor.png"
  },
];

export function SignatureOfferings() {
  return (
    <section id="hizmetlerimiz" className="py-24 bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="h2 mb-4">Uzmanlık Alanlarımız</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground text-lg">
            G&G Hukuk Bürosu olarak, en çok ihtiyaç duyduğunuz anlarda derinlemesine bilgi birikimimizle yanınızdayız.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {offerings.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-[var(--shadow-subtle)] hover:shadow-[var(--shadow-prominent)] transition-all duration-500"
              >
                <div className="h-48 w-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/10 transition-colors duration-500" />
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 z-20 bg-background/90 backdrop-blur-sm p-3 rounded-xl shadow-lg">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="h3 mb-3 text-xl">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {item.description}
                  </p>
                  <a href="#iletisim" className="inline-flex items-center text-sm font-medium text-accent group-hover:text-accent/80 transition-colors">
                    Detaylı Bilgi Alın <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
