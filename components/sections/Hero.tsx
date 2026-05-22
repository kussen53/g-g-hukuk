import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, ShieldCheck, Award } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero2.png"
          alt="G&G Hukuk Bürosu"
          fill
          priority
          quality={90}
          className="object-cover object-center"
        />
      </div>
      
      {/* Premium Dark Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-background/95 via-background/80 to-transparent dark:from-background/95 dark:via-background/90 dark:to-background/50" />
      
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-3/5 text-left pt-12">
          <div className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent mb-8 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-accent mr-2 animate-pulse"></span>
            Kartal'ın Güvenilir Hukuk Bürosu
          </div>
          
          <h1 className="h1 mb-6 text-foreground">
            Adalete Giden Yolda <br className="hidden lg:block"/>
            <span className="text-accent italic font-serif">Güçlü ve Stratejik</span> Adımlar
          </h1>
          
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Ceza, boşanma ve iş hukuku alanlarında uzman avukatlarımızla, bölgenizdeki haklarınızı koruyun ve geleceğinizi güvence altına alın. Sadece savunmuyor, sonuç odaklı stratejiler üretiyoruz.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#iletisim" className={cn(buttonVariants({ size: "lg" }), "bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-prominent)] text-base font-medium transition-all duration-300 rounded-full px-8")}>
              Hemen Danışmanlık Alın <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="#hizmetlerimiz" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-accent/30 bg-background/50 backdrop-blur-md text-foreground hover:bg-background/80 hover:border-accent/50 text-base font-medium transition-all duration-300 rounded-full px-8")}>
              Çalışma Alanlarımız
            </a>
          </div>
          
          <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center gap-6 opacity-90 border-t border-border/50 pt-6">
            <div className="flex items-center gap-3 text-sm font-medium text-foreground">
               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-md">
                 <ShieldCheck className="h-5 w-5 text-accent" />
               </div>
               İstanbul Barosu'na Kayıtlı
            </div>
            <div className="hidden sm:block w-px h-8 bg-border/50" />
            <div className="flex items-center gap-3 text-sm font-medium text-foreground">
               <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background shadow-md">
                 <Award className="h-5 w-5 text-accent" />
               </div>
               Uzman Avukat Kadrosu
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
