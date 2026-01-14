import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Calendar,
  Clock,
  Users,
  Check,
  X,
  ChevronLeft,
  Star,
} from "lucide-react";
import { format } from "date-fns";
import { hu } from "date-fns/locale";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getTourBySlug, mockTours } from "@/lib/data/tours";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return mockTours.map((tour) => ({
    slug: tour.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Túra nem található",
    };
  }

  return {
    title: tour.title,
    description: tour.short_description,
    openGraph: {
      images: [tour.images[0]],
    },
  };
}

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

export default async function TourDetailPage({ params }: Props) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const upcomingDates = tour.tour_dates
    .filter(
      (d) => d.status === "scheduled" && new Date(d.start_date) > new Date()
    )
    .sort(
      (a, b) =>
        new Date(a.start_date).getTime() - new Date(b.start_date).getTime()
    );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Image */}
      <section className="relative h-[50vh] min-h-[400px] w-full">
        <Image
          src={tour.images[0]}
          alt={tour.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="container absolute inset-x-0 bottom-0 mx-auto px-4 pb-8">
          <Link
            href="/turak"
            className="mb-4 inline-flex items-center text-white/80 hover:text-white"
          >
            <ChevronLeft className="mr-1 h-4 w-4" />
            Vissza a túrákhoz
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Badge className={getDifficultyColor(tour.difficulty)}>
              {tour.difficulty}
            </Badge>
            <Badge variant="secondary" className="bg-white/20 text-white">
              <MapPin className="mr-1 h-3 w-3" />
              {tour.location}
            </Badge>
          </div>
          <h1 className="mt-4 font-montserrat text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            {tour.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Quick Info */}
              <div className="mb-8 flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="font-medium">{tour.duration_days} nap</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="font-medium">
                    Max {tour.max_participants} fő
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 fill-secondary text-secondary" />
                  <span className="font-medium">4.9 (23 értékelés)</span>
                </div>
              </div>

              {/* Description */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>A túráról</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-green max-w-none">
                    {tour.description.split("\n").map((paragraph, idx) => {
                      if (paragraph.startsWith("## ")) {
                        return (
                          <h2
                            key={idx}
                            className="mt-6 font-montserrat text-xl font-semibold"
                          >
                            {paragraph.replace("## ", "")}
                          </h2>
                        );
                      }
                      if (paragraph.startsWith("### ")) {
                        return (
                          <h3
                            key={idx}
                            className="mt-4 font-montserrat text-lg font-semibold"
                          >
                            {paragraph.replace("### ", "")}
                          </h3>
                        );
                      }
                      if (paragraph.trim()) {
                        return (
                          <p key={idx} className="mt-2 text-muted-foreground">
                            {paragraph}
                          </p>
                        );
                      }
                      return null;
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Highlights */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Fénypontok</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-3 md:grid-cols-2">
                    {tour.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Included / Not Included */}
              <div className="grid gap-8 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-700">
                      Az ár tartalmazza
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tour.included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-700">
                      Az ár nem tartalmazza
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {tour.not_included.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                          <span className="text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {/* Gallery */}
              {tour.images.length > 1 && (
                <Card className="mt-8">
                  <CardHeader>
                    <CardTitle>Galéria</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                      {tour.images.slice(1).map((image, idx) => (
                        <div
                          key={idx}
                          className="relative aspect-square overflow-hidden rounded-lg"
                        >
                          <Image
                            src={image}
                            alt={`${tour.title} - ${idx + 2}`}
                            fill
                            className="object-cover transition-transform hover:scale-105"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Sidebar - Booking Card */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24 shadow-xl">
                <CardHeader>
                  <div className="flex items-baseline justify-between">
                    <CardTitle className="font-montserrat text-2xl">
                      {formatPrice(tour.price)}
                    </CardTitle>
                    <span className="text-muted-foreground">/ fő</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Upcoming Dates */}
                  <div>
                    <h4 className="mb-3 font-semibold">Következő időpontok</h4>
                    {upcomingDates.length > 0 ? (
                      <div className="space-y-2">
                        {upcomingDates.slice(0, 3).map((date) => (
                          <div
                            key={date.id}
                            className="flex items-center justify-between rounded-lg border p-3"
                          >
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-primary" />
                              <span className="font-medium">
                                {format(new Date(date.start_date), "yyyy. MMM d.", {
                                  locale: hu,
                                })}
                              </span>
                            </div>
                            <Badge
                              variant={
                                date.available_spots > 4 ? "secondary" : "destructive"
                              }
                              className={
                                date.available_spots > 4
                                  ? "bg-green-100 text-green-800"
                                  : ""
                              }
                            >
                              {date.available_spots} hely
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Jelenleg nincs meghirdetett időpont.
                      </p>
                    )}
                  </div>

                  <Separator />

                  {/* CTA */}
                  {upcomingDates.length > 0 ? (
                    <Button asChild className="w-full" size="lg">
                      <Link href={`/foglalas/${tour.slug}`}>
                        Foglalás
                      </Link>
                    </Button>
                  ) : (
                    <Button asChild variant="outline" className="w-full" size="lg">
                      <Link href="/kapcsolat">
                        Érdeklődöm
                      </Link>
                    </Button>
                  )}

                  <p className="text-center text-xs text-muted-foreground">
                    Kérdésed van? Írj nekünk bátran!
                  </p>

                  <Button asChild variant="outline" className="w-full">
                    <Link href="/kapcsolat">Kapcsolatfelvétel</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
