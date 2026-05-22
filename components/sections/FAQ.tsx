import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Türkiye'de boşanma davası açmak için ilk adım nedir?",
    a: "Boşanma davası açmak için öncelikle hangi boşanma türünün (anlaşmalı veya çekişmeli) size uygun olduğunu belirlemek gerekir. Durumunuzun hukuki bir değerlendirmesi için bizimle iletişime geçerek ilk danışmanlık randevunuzu oluşturabilirsiniz."
  },
  {
    q: "Danışmanlık ücretleri nasıl belirleniyor?",
    a: "Danışmanlık ücretlerimiz İstanbul Barosu'nun belirlediği asgari ücret tarifesi ve davanın karmaşıklığına göre şekillenir. İlk görüşmemizde durumu değerlendirdikten sonra size şeffaf bir şekilde bilgi veriyoruz."
  },
  {
    q: "Avukat-müvekkil gizliliği ne anlama gelir?",
    a: "Hukuk büromuzla paylaştığınız tüm bilgiler, mesleki sır ve avukat-müvekkil gizliliği çerçevesinde kesinlikle üçüncü şahıslarla paylaşılmaz. Güveniniz bizim için her şeyden önemlidir."
  },
  {
    q: "İşçi alacakları davaları ne kadar sürer?",
    a: "İş mahkemelerindeki davaların süresi iş yüküne, toplanacak delillere ve sürecin zorunlu arabuluculuk aşamasına göre değişiklik gösterir. Genellikle 1 ila 2 yıl arasında sonuçlanmaktadır."
  }
];

export function FAQ() {
  return (
    <section id="sss" className="py-24 bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="h2 text-foreground mb-4">Sıkça Sorulan Sorular</h2>
            <p className="text-muted-foreground text-lg">Hukuki süreçlerle ilgili aklınıza takılan temel konular.</p>
          </div>
          <Accordion className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-left font-heading text-lg hover:text-accent transition-colors">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
