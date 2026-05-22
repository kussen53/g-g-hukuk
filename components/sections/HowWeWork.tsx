import { PhoneCall, FileSearch, Scale } from "lucide-react";

export function HowWeWork() {
  const steps = [
    {
      title: "1. İlk İletişim",
      description: "Bizi arayın veya WhatsApp'tan yazın. Sorununuzun ne olduğunu kısaca dinliyor ve gizlilik çerçevesinde not alıyoruz.",
      icon: PhoneCall
    },
    {
      title: "2. Ön Değerlendirme",
      description: "Dosyanızı veya konunuzu detaylıca inceliyor, hukuki olarak atılabilecek adımları ve riskleri size şeffafça anlatıyoruz.",
      icon: FileSearch
    },
    {
      title: "3. Hukuki Aksiyon",
      description: "Sizinle birlikte stratejiyi belirliyor ve haklarınızı korumak için resmi yasal süreci hızla başlatıyoruz.",
      icon: Scale
    }
  ];

  return (
    <section className="py-24 bg-secondary/20 border-t border-border/50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="h2 mb-4">Sürecimiz Nasıl İşliyor?</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6 rounded-full" />
          <p className="text-muted-foreground text-lg">
            Hukuki meselelerin stresli olabileceğini biliyoruz. Sürprizlere yer bırakmayan, net ve şeffaf bir çalışma prensibi benimsiyoruz.
          </p>
        </div>

        <div className="grid gap-12 md:grid-cols-3 relative">
          <div className="hidden md:block absolute top-10 left-[15%] right-[15%] h-[2px] bg-border border-dashed border-t-2 border-border/50 z-0" />
          
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              <div className="w-20 h-20 rounded-2xl bg-card border border-border shadow-lg flex items-center justify-center mb-8 relative z-10 group-hover:-translate-y-2 transition-transform duration-300">
                <step.icon className="h-10 w-10 text-accent" />
              </div>
              <h3 className="h3 text-xl mb-3 font-semibold">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
