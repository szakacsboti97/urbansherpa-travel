import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mountain, Users, Award, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Rólunk",
  description:
    "Ismerd meg az Urban Sherpa Travel csapatát! Több mint 10 év tapasztalat a kalandtúrák szervezésében.",
};

const team = [
  {
    name: "Szabó Márton",
    role: "Alapító, Túravezető",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    bio: "15 éve vezet túrákat az Alpokban és a Kárpátokban. Szenvedélye a hegymászás.",
  },
  {
    name: "Kiss Réka",
    role: "Túravezető, Rafting oktató",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    bio: "Vízi sportok szakértője, okleveles rafting és kajak oktató.",
  },
  {
    name: "Tóth Gergő",
    role: "Túravezető, Kerékpár szakértő",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    bio: "Szenvedélyes kerékpáros, Magyarország és a környező országok útjainak szakértője.",
  },
];

const stats = [
  { value: "500+", label: "Szervezett túra" },
  { value: "3000+", label: "Elégedett utas" },
  { value: "15+", label: "Év tapasztalat" },
  { value: "25+", label: "Célország" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] w-full">
        <Image
          src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=1920"
          alt="Urban Sherpa csapat"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/30" />
        <div className="container absolute inset-x-0 bottom-0 mx-auto px-4 pb-12 text-center">
          <h1 className="font-montserrat text-4xl font-bold text-white md:text-5xl">
            Rólunk
          </h1>
          <p className="mt-4 text-lg text-white/80">
            A kaland a szenvedélyünk, a természet az otthonunk
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="relative -mt-12 z-10 pb-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="text-center">
                <CardContent className="py-6">
                  <p className="font-montserrat text-3xl font-bold text-primary">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-montserrat text-3xl font-bold">
              Történetünk
            </h2>
            <div className="mt-8 space-y-4 text-lg text-muted-foreground">
              <p>
                Az Urban Sherpa Travel 2010-ben alakult, amikor egy csoport
                lelkes természetjáró úgy döntött, hogy megosztja másokkal is a
                hegyek és a vadon szeretetét.
              </p>
              <p>
                Azóta több ezer utassal fedeztük fel együtt Európa legszebb
                túraútvonalait - a Magas-Tátrától a Dolomitokig, a norvég
                fjordoktól a szlovén folyókig.
              </p>
              <p>
                Hiszünk abban, hogy a természetben töltött idő gazdagítja az
                életet, erősíti a testet és a lelket. Célunk, hogy mindenki
                számára elérhetővé tegyük ezeket az élményeket - biztonságos
                környezetben, profi vezetéssel.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-montserrat text-3xl font-bold">
            Értékeink
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <Card className="border-none text-center">
              <CardContent className="pt-6">
                <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                  <Mountain className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 font-montserrat text-lg font-semibold">
                  Kaland
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Minden túránkon új felfedezések és emlékezetes élmények
                  várnak.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none text-center">
              <CardContent className="pt-6">
                <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 font-montserrat text-lg font-semibold">
                  Közösség
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Kis csoportjainkban életre szóló barátságok születnek.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none text-center">
              <CardContent className="pt-6">
                <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 font-montserrat text-lg font-semibold">
                  Szakértelem
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Képzett túravezetőink garantálják a biztonságos élményt.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none text-center">
              <CardContent className="pt-6">
                <div className="mx-auto w-fit rounded-full bg-primary/10 p-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 font-montserrat text-lg font-semibold">
                  Fenntarthatóság
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Környezettudatos utazás és a természet védelme.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-center font-montserrat text-3xl font-bold">
            Csapatunk
          </h2>
          <p className="mt-4 text-center text-lg text-muted-foreground">
            Ismerkedj meg túravezetőinkkel!
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {team.map((member) => (
              <Card key={member.name} className="overflow-hidden">
                <div className="relative h-64">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-montserrat text-xl font-semibold">
                    {member.name}
                  </h3>
                  <p className="text-sm text-primary">{member.role}</p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {member.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-montserrat text-3xl font-bold text-primary-foreground">
            Csatlakozz hozzánk!
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Válogass túráink közül és indulj velünk a következő kalandba!
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-8">
            <Link href="/turak">
              Túrák megtekintése
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
