"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, "Ad soyad en az 2 karakter olmalıdır."),
  email: z.string().email("Geçerli bir e-posta adresi giriniz."),
  phone: z.string().min(10, "Geçerli bir telefon numarası giriniz."),
  message: z.string().min(10, "Mesajınız en az 10 karakter olmalıdır."),
});

type FormValues = z.infer<typeof formSchema>;

export function LocationContact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section id="iletisim" className="py-24 bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="h2 text-foreground mb-4">Bize Ulaşın</h2>
          <p className="max-w-2xl mx-auto text-muted-foreground text-lg">
            Hukuki sürecinizi başlatmak veya danışmanlık almak için aşağıdaki formu doldurabilir veya iletişim bilgilerimizden bize ulaşabilirsiniz.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Map */}
          <div className="space-y-8">
            <div className="bg-secondary/50 p-8 rounded-2xl shadow-[var(--shadow-subtle)] space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-semibold text-lg mb-1">Adres</h4>
                  <address className="not-italic text-muted-foreground leading-relaxed">
                    Soğanlık Yeni, Baltacı Mehmet Paşa Sk.<br />
                    No:4 Ac Moment A blok Kat:13 D:145<br />
                    34862 Kartal/İstanbul, Türkiye
                  </address>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-semibold text-lg mb-1">Telefon</h4>
                  <a href="tel:05324578158" className="text-muted-foreground hover:text-primary transition-colors">
                    0532 457 81 58
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-accent shrink-0 mt-1" />
                <div>
                  <h4 className="font-heading font-semibold text-lg mb-1">E-posta</h4>
                  <a href="mailto:info@gghukuk.placeholder" className="text-muted-foreground hover:text-primary transition-colors">
                    info@gghukuk.placeholder
                  </a>
                </div>
              </div>
            </div>
            
            <div className="h-[300px] rounded-2xl overflow-hidden shadow-[var(--shadow-subtle)] border border-border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3013.9872221971775!2d29.1869!3d40.8943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac37a0c10b78d%3A0x8e82024de13a1a6f!2sKartal%2C%20%C4%B0stanbul!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="G&G Hukuk Bürosu Konum"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background border border-border p-8 rounded-2xl shadow-[var(--shadow-prominent)]">
            <h3 className="font-heading text-2xl font-semibold mb-6">Danışmanlık Talep Edin</h3>
            {isSuccess ? (
              <div className="p-6 bg-[#E0D9D0] text-[#2A3B4C] rounded-lg border border-[#C8A067]">
                <p className="font-medium text-lg mb-2">Talebiniz alınmıştır.</p>
                <p>En kısa sürede sizinle iletişime geçeceğiz. Teşekkür ederiz.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Ad Soyad</Label>
                  <Input id="fullName" placeholder="Adınız ve Soyadınız" {...register("fullName")} className="bg-secondary/30" />
                  {errors.fullName && <p className="text-destructive text-sm mt-1">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-posta</Label>
                  <Input id="email" type="email" placeholder="ornek@email.com" {...register("email")} className="bg-secondary/30" />
                  {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon Numarası</Label>
                  <Input id="phone" type="tel" placeholder="05XX XXX XX XX" {...register("phone")} className="bg-secondary/30" />
                  {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Mesajınız (Kısaca Hukuki Konu)</Label>
                  <Textarea id="message" placeholder="Size nasıl yardımcı olabiliriz?" rows={4} {...register("message")} className="bg-secondary/30 resize-none" />
                  {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
                </div>
                <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 text-base" disabled={isSubmitting}>
                  {isSubmitting ? "Gönderiliyor..." : "Talebi Gönder"}
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-4">
                  Göndererek <a href="#" className="underline hover:text-primary">Gizlilik Politikası</a>'nı kabul etmiş olursunuz.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
