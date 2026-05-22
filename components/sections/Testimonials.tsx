import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "[Müşteri adı]",
    area: "[Avukatlık Alanı]",
    quote: "Bu alana gelecekte eklenecek gerçek müşteri yorumları yer alacaktır.",
  },
  {
    name: "[Müşteri adı]",
    area: "[Avukatlık Alanı]",
    quote: "Bu alana gelecekte eklenecek gerçek müşteri yorumları yer alacaktır.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="h2 text-foreground mb-4">Müvekkillerimizin Yorumları</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">Başarıyla sonuçlandırdığımız süreçlerin ardından müvekkillerimizin deneyimleri.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-background p-8 rounded-2xl shadow-[var(--shadow-subtle)] relative">
              <Quote className="absolute top-8 right-8 h-8 w-8 text-accent/20" />
              <p className="text-lg italic text-muted-foreground mb-6 leading-relaxed">"{t.quote}"</p>
              <div>
                <p className="font-heading font-semibold text-foreground">{t.name}</p>
                <p className="text-sm text-accent">{t.area}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
