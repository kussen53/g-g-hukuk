import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function ArticlesPreview() {
  const articles = [
    {
      title: "Anlaşmalı Boşanma Davası Ne Kadar Sürer?",
      category: "Aile Hukuku",
      image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "İşçi Hakları: Kıdem Tazminatı Nasıl Hesaplanır?",
      category: "İş Hukuku",
      image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Ağır Ceza Mahkemelerinde Süreç Nasıl İşler?",
      category: "Ceza Hukuku",
      image: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-background border-t border-border/50">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="h2 mb-4">Güncel Hukuki Makaleler</h2>
            <div className="w-20 h-1 bg-accent mb-2 rounded-full" />
          </div>
          <a href="#" className="text-accent font-medium inline-flex items-center hover:opacity-80 transition-opacity">
            Tüm Makaleleri Gör <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {articles.map((article, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative h-48 w-full overflow-hidden rounded-xl mb-4 bg-muted">
                <Image 
                  src={article.image}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  unoptimized
                />
              </div>
              <div className="text-xs font-bold text-accent uppercase tracking-wider mb-2">{article.category}</div>
              <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2">{article.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
