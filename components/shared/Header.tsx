"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col gap-0.5 group">
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-primary transition-colors group-hover:text-primary/80">
            G&G Hukuk Bürosu
          </span>
          <span className="hidden sm:inline-block text-xs sm:text-sm font-medium text-muted-foreground">
            Av. Yusuf Güneri - Kartal Avukatlık Hizmetleri
          </span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-8">
          <Link href="#hizmetlerimiz" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Hizmetlerimiz</Link>
          <Link href="#yaklasimimiz" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Yaklaşımımız</Link>
          <Link href="#hakkimizda" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Hakkımızda</Link>
          <Link href="#iletisim" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">İletişim</Link>
        </nav>

        <div className="flex items-center gap-4">
          <a href="tel:05324578158" className={cn(buttonVariants(), "flex items-center gap-2 bg-accent text-accent-foreground hover:bg-accent/90 shadow-[var(--shadow-subtle)] hover:shadow-[var(--shadow-prominent)] transition-all duration-300")}>
            <Phone className="h-4 w-4" />
            <span className="hidden sm:inline-block">0532 457 81 58</span>
            <span className="sm:hidden">Ara</span>
          </a>
        </div>
      </div>
    </header>
  );
}
