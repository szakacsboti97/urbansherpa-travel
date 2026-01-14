import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getTourBySlug } from "@/lib/data/tours";
import { BookingForm } from "./booking-form";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Túra nem található",
    };
  }

  return {
    title: `Foglalás - ${tour.title}`,
    description: `Foglald le helyedet a ${tour.title} túrán!`,
  };
}

export default async function BookingPage({ params }: Props) {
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

  if (upcomingDates.length === 0) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <Link
          href={`/turak/${slug}`}
          className="mb-8 inline-flex items-center text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="mr-1 h-4 w-4" />
          Vissza a túra részleteihez
        </Link>

        <div className="mx-auto max-w-2xl">
          <h1 className="font-montserrat text-3xl font-bold">Foglalás</h1>
          <p className="mt-2 text-lg text-muted-foreground">{tour.title}</p>

          <div className="mt-8">
            <BookingForm tour={tour} upcomingDates={upcomingDates} />
          </div>
        </div>
      </div>
    </div>
  );
}
