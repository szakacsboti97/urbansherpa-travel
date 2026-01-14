import Link from "next/link";
import Image from "next/image";
import {
  Mountain,
  Users,
  Shield,
  MapPin,
  Calendar,
  Clock,
  ArrowRight,
  Star,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Placeholder túrák - később Supabase-ből jönnek
const featuredTours = [
  {
    id: 1,
    slug: "magas-tatra-turazas",
    title: "Magas-Tátra Túrázás",
    shortDescription:
      "5 napos túra a Magas-Tátra legszebb csúcsaira és völgyeibe.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    difficulty: "Közepes",
    duration: "5 nap",
    price: 189000,
    location: "Szlovákia",
    nextDate: "2025. március 15.",
  },
  {
    id: 2,
    slug: "szloven-kalandok",
    title: "Szlovén Kalandok",
    shortDescription:
      "Rafting, kanyoning és túrázás Szlovénia gyönyörű természetében.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800",
    difficulty: "Haladó",
    duration: "7 nap",
    price: 259000,
    location: "Szlovénia",
    nextDate: "2025. április 5.",
  },
  {
    id: 3,
    slug: "dolomitok-felfedezese",
    title: "Dolomitok Felfedezése",
    shortDescription:
      "Via ferraták és panoráma túrák az olasz Dolomitokban.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    difficulty: "Haladó",
    duration: "6 nap",
    price: 299000,
    location: "Olaszország",
    nextDate: "2025. május 10.",
  },
];

const features = [
  {
    icon: Users,
    title: "Kis csoportok",
    description: "Maximum 12 fős csoportjainkban mindenki élményben részesül.",
  },
  {
    icon: Shield,
    title: "Biztonság",
    description: "Képzett túravezetők és professzionális felszerelés.",
  },
  {
    icon: Mountain,
    title: "Egyedi útvonalak",
    description: "Általunk tervezett, különleges túraútvonalak.",
  },
];

const testimonials = [
  {
    name: "Kovács Anna",
    text: "Életem egyik legjobb élménye volt a Magas-Tátra túra! A szervezés tökéletes, a túravezető fantasztikus.",
    rating: 5,
  },
  {
    name: "Nagy Péter",
    text: "Már a harmadik túrám az Urban Sherpával. Mindig új kalandok, profi csapat.",
    rating: 5,
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("hu-HU").format(price) + " Ft";
}

function getDifficultyColor(difficulty: string) {
  switch (difficulty) {
    case "Könnyű":
      return "bg-green-100 text-green-800";
    case "Közepes":
      return "bg-yellow-100 text-yellow-800";
    case "Haladó":
      return "bg-orange-100 text-orange-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
}

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=1920"
            alt="Hegyi túrázók"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/50" />
        </div>
        <div className="container relative mx-auto flex h-full items-center px-4">
          <div className="max-w-2xl text-primary-foreground">
            <h1 className="font-montserrat text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Fedezd fel a természet csodáit velünk
            </h1>
            <p className="mt-6 text-lg text-primary-foreground/90 md:text-xl">
              Csoportos kalandtúrák professzionális túravezetőkkel. Hegyek,
              vizek, erdők - minden, ami kaland!
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                variant="secondary"
                asChild
                className="font-semibold"
              >
                <Link href="/turak">
                  Túráink megtekintése
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href="/kapcsolat">Kapcsolatfelvétel</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-montserrat text-3xl font-bold text-foreground md:text-4xl">
              Miért válassz minket?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Több mint 10 év tapasztalat a kalandtúrák szervezésében
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-none shadow-lg">
                <CardContent className="flex flex-col items-center p-8 text-center">
                  <div className="rounded-full bg-primary/10 p-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mt-4 font-montserrat text-xl font-semibold">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours Section */}
      <section className="bg-muted py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-montserrat text-3xl font-bold text-foreground md:text-4xl">
                Kiemelt túráink
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Következő induló csoportjaink
              </p>
            </div>
            <Button variant="outline" asChild className="hidden md:flex">
              <Link href="/turak">
                Összes túra
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredTours.map((tour) => (
              <Card
                key={tour.id}
                className="group overflow-hidden border-none shadow-lg transition-shadow hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={tour.image}
                    alt={tour.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <Badge
                    className={`absolute left-4 top-4 ${getDifficultyColor(tour.difficulty)}`}
                  >
                    {tour.difficulty}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{tour.location}</span>
                  </div>
                  <h3 className="mt-2 font-montserrat text-xl font-semibold">
                    {tour.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-muted-foreground">
                    {tour.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{tour.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{tour.nextDate}</span>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-montserrat text-xl font-bold text-primary">
                      {formatPrice(tour.price)}
                    </span>
                    <Button asChild>
                      <Link href={`/turak/${tour.slug}`}>Részletek</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Button asChild>
              <Link href="/turak">
                Összes túra megtekintése
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="font-montserrat text-3xl font-bold text-foreground md:text-4xl">
              Vendégeink mondták
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Több száz elégedett utazó véleménye
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.name} className="border-none shadow-lg">
                <CardContent className="p-8">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-secondary text-secondary"
                      />
                    ))}
                  </div>
                  <p className="mt-4 text-lg italic text-foreground">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <p className="mt-4 font-semibold text-primary">
                    {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-montserrat text-3xl font-bold text-primary-foreground md:text-4xl">
            Készen állsz a kalandra?
          </h2>
          <p className="mt-4 text-lg text-primary-foreground/90">
            Csatlakozz hozzánk és fedezd fel a világ legszebb helyeit!
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/turak">Túrát keresek</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/kapcsolat">Kérdésem van</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
