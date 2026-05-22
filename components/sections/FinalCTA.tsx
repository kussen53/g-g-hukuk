import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  return (
    <section className="py-24 bg-accent text-accent-foreground">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="h2 mb-6">Hukuki Belirsizlikleri Giderin, Haklarınızı Koruyun.</h2>
        <p className="text-accent-foreground/90 text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
          Zaman kaybetmeden uzman bir ekiple yola çıkmak, başarılı bir sonucun ilk adımıdır. Bugün randevunuzu alın.
        </p>
        <a href="#iletisim" className={cn(buttonVariants({ size: "lg" }), "bg-background text-foreground hover:bg-background/90 text-base font-medium shadow-[var(--shadow-prominent)] transition-all duration-300")}>
          Hemen Danışmanlık Alın <ArrowRight className="ml-2 h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
