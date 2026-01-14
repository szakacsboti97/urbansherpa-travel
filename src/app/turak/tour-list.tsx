import Link from "next/link";
import Image from "next/image";
import { MapPin, Calendar, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { filterTours } from "@/lib/data/tours";
import { format } from "date-fns";
import { hu } from "date-fns/locale";

type Props = {
  difficulty?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
};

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

function getNextTourDate(tourDates: { start_date: string; status: string }[]) {
  const upcoming = tourDates
    .filter((d) => d.status === "scheduled" && new Date(d.start_date) > new Date())
    .sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());

  return upcoming[0];
}

export function TourList({ difficulty, search, minPrice, maxPrice }: Props) {
  const tours = filterTours({
    difficulty,
    search,
    minPrice,
    maxPrice,
  });

  if (tours.length === 0) {
    return (
      <div className="rounded-lg border border-dashed p-12 text-center">
        <h3 className="font-montserrat text-xl font-semibold">
          Nincs találat
        </h3>
        <p className="mt-2 text-muted-foreground">
          Próbálj más szűrési feltételeket!
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/turak">Összes túra megtekintése</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-6 text-muted-foreground">
        {tours.length} túra található
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {tours.map((tour) => {
          const nextDate = getNextTourDate(tour.tour_dates);

          return (
            <Card
              key={tour.id}
              className="group overflow-hidden border-none shadow-lg transition-shadow hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={tour.images[0]}
                  alt={tour.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <Badge
                  className={`absolute left-4 top-4 ${getDifficultyColor(tour.difficulty)}`}
                >
                  {tour.difficulty}
                </Badge>
                {tour.featured && (
                  <Badge className="absolute right-4 top-4 bg-secondary text-secondary-foreground">
                    Kiemelt
                  </Badge>
                )}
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
                  {tour.short_description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{tour.duration_days} nap</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>Max {tour.max_participants} fő</span>
                  </div>
                  {nextDate && (
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {format(new Date(nextDate.start_date), "MMM d.", {
                          locale: hu,
                        })}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="font-montserrat text-xl font-bold text-primary">
                      {formatPrice(tour.price)}
                    </span>
                    <span className="text-sm text-muted-foreground">/fő</span>
                  </div>
                  <Button asChild>
                    <Link href={`/turak/${tour.slug}`}>Részletek</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
