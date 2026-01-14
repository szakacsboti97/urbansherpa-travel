import { Suspense } from "react";
import { Metadata } from "next";
import { TourList } from "./tour-list";
import { TourFilters } from "./tour-filters";

export const metadata: Metadata = {
  title: "Túráink",
  description:
    "Fedezd fel kalandtúráinkat! Hegyi túrák, rafting, kerékpártúrák és még sok más.",
};

export default function ToursPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-montserrat text-4xl font-bold text-primary-foreground md:text-5xl">
            Túráink
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80">
            Válassz a kalandtúráink közül és indulj velünk felfedezni a világot!
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-4">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <Suspense fallback={<div>Betöltés...</div>}>
                <TourFilters />
              </Suspense>
            </aside>

            {/* Tour List */}
            <div className="lg:col-span-3">
              <Suspense fallback={<TourListSkeleton />}>
                <TourListWrapper searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

async function TourListWrapper({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  return (
    <TourList
      difficulty={params.nehezseg as string | undefined}
      search={params.kereses as string | undefined}
      minPrice={params.min_ar ? Number(params.min_ar) : undefined}
      maxPrice={params.max_ar ? Number(params.max_ar) : undefined}
    />
  );
}

function TourListSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-96 animate-pulse rounded-lg bg-muted"
        />
      ))}
    </div>
  );
}
