import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sikeres foglalás",
  description: "Foglalásod sikeresen rögzítettük!",
};

export default function BookingSuccessPage() {
  return (
    <div className="min-h-screen bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-xl text-center">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-green-100 p-4">
              <CheckCircle className="h-16 w-16 text-green-600" />
            </div>
          </div>

          <h1 className="font-montserrat text-3xl font-bold text-foreground">
            Sikeres foglalás!
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Köszönjük a foglalásod! Hamarosan e-mailben küldjük a részleteket és
            a fizetési instrukciókat.
          </p>

          <Card className="mt-8 text-left">
            <CardContent className="pt-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Mail className="h-5 w-5 text-primary" />
                Következő lépések
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <span className="font-bold text-primary">1.</span>
                  Ellenőrizd az e-mail fiókodat (spam mappát is!)
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">2.</span>
                  Utald át a foglalási díjat (összeg 30%-a) a megadott
                  bankszámlára
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">3.</span>
                  A foglalási díj beérkezése után visszaigazoljuk a helyfoglalást
                </li>
                <li className="flex gap-2">
                  <span className="font-bold text-primary">4.</span>A fennmaradó
                  összeget a túra előtt 14 nappal kell rendezni
                </li>
              </ul>
            </CardContent>
          </Card>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link href="/turak">
                További túrák
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Vissza a főoldalra</Link>
            </Button>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Kérdésed van? Írj nekünk:{" "}
            <a
              href="mailto:info@urbansherpa.travel"
              className="font-medium text-primary hover:underline"
            >
              info@urbansherpa.travel
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
