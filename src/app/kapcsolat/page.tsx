import { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Kapcsolat",
  description:
    "Lépj kapcsolatba velünk! Kérdésed van túráinkkal kapcsolatban? Szívesen segítünk.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-montserrat text-4xl font-bold text-primary-foreground md:text-5xl">
            Kapcsolat
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Kérdésed van? Szívesen segítünk!
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Form */}
            <div>
              <h2 className="font-montserrat text-2xl font-bold">
                Írj nekünk!
              </h2>
              <p className="mt-2 text-muted-foreground">
                Töltsd ki az alábbi űrlapot és hamarosan válaszolunk.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Elérhetőségeink</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">E-mail</p>
                      <a
                        href="mailto:info@urbansherpa.travel"
                        className="font-medium hover:text-primary"
                      >
                        info@urbansherpa.travel
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Telefon</p>
                      <a
                        href="tel:+36301234567"
                        className="font-medium hover:text-primary"
                      >
                        +36 30 123 4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Cím</p>
                      <p className="font-medium">1234 Budapest, Kaland utca 1.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Nyitvatartás
                      </p>
                      <p className="font-medium">H-P: 9:00 - 17:00</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Kövess minket!</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted"
                    >
                      <Facebook className="h-5 w-5 text-primary" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-lg border p-3 transition-colors hover:bg-muted"
                    >
                      <Instagram className="h-5 w-5 text-primary" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Gyakran Ismételt Kérdések</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium">Hogyan foglalhatok túrát?</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Válaszd ki a kívánt túrát, add meg adataidat és küldd el a
                      foglalást. E-mailben kapod a visszaigazolást.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Lemondhatom a foglalást?</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      A túra előtt 30 nappal díjmentesen, 14 nappal 50%
                      visszatérítéssel lehetséges.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Milyen felszerelés kell?</h4>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Minden túránál részletes felszerelés-listát küldünk a
                      foglalás visszaigazolásakor.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
