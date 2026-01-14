"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Mountain,
  Calendar,
  Package,
  Settings,
  TrendingUp,
  LogOut,
  ChevronLeft,
  Eye,
  Edit,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockTours } from "@/lib/data/tours";

export default function AdminToursPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const adminToken = localStorage.getItem("admin_authenticated");
    if (adminToken !== "true") {
      router.push("/admin");
      return;
    }
    setIsAuthenticated(true);
  }, [router]);

  const logout = () => {
    localStorage.removeItem("admin_authenticated");
    router.push("/admin");
  };

  if (isAuthenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r bg-sidebar text-sidebar-foreground">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <Mountain className="h-6 w-6" />
          <span className="font-montserrat text-lg font-bold">Admin</span>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          <Link
            href="/admin"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-sidebar-accent"
          >
            <TrendingUp className="h-5 w-5" />
            Dashboard
          </Link>
          <Link
            href="/admin/turak"
            className="flex items-center gap-3 rounded-lg bg-sidebar-accent px-3 py-2 text-sidebar-accent-foreground"
          >
            <Package className="h-5 w-5" />
            Túrák
          </Link>
          <Link
            href="/admin/foglalasok"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-sidebar-accent"
          >
            <Calendar className="h-5 w-5" />
            Foglalások
          </Link>
          <Link
            href="/admin/beallitasok"
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-sidebar-accent"
          >
            <Settings className="h-5 w-5" />
            Beállítások
          </Link>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 border-t p-4">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={logout}
          >
            <LogOut className="mr-2 h-5 w-5" />
            Kijelentkezés
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/admin">
                <ChevronLeft className="h-5 w-5" />
              </Link>
            </Button>
            <div>
              <h1 className="font-montserrat text-3xl font-bold">Túrák</h1>
              <p className="text-muted-foreground">
                {mockTours.length} túra a rendszerben
              </p>
            </div>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Új túra
          </Button>
        </div>

        {/* Tours List */}
        <div className="mt-8 space-y-4">
          {mockTours.map((tour) => (
            <Card key={tour.id} className="overflow-hidden">
              <div className="flex">
                <div className="relative h-32 w-48 shrink-0">
                  <Image
                    src={tour.images[0]}
                    alt={tour.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between p-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-montserrat text-lg font-semibold">
                        {tour.title}
                      </h3>
                      {tour.featured && (
                        <Badge className="bg-secondary text-secondary-foreground">
                          Kiemelt
                        </Badge>
                      )}
                      <Badge
                        className={
                          tour.active
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }
                      >
                        {tour.active ? "Aktív" : "Inaktív"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {tour.location} • {tour.duration_days} nap •{" "}
                      {new Intl.NumberFormat("hu-HU").format(tour.price)} Ft
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {tour.tour_dates.filter((d) => d.status === "scheduled").length}{" "}
                      aktív időpont
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <Link href={`/turak/${tour.slug}`} target="_blank">
                        <Eye className="mr-2 h-4 w-4" />
                        Megtekintés
                      </Link>
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Szerkesztés
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 border-dashed">
          <CardContent className="py-8 text-center">
            <p className="text-sm text-muted-foreground">
              A túrák szerkesztése és hozzáadása a Supabase admin felületen
              keresztül lesz elérhető, amint beállítod a Supabase projektet.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Lásd: <code className="rounded bg-muted px-1">.env.example</code>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
