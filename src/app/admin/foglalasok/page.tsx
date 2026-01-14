"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { hu } from "date-fns/locale";
import {
  Mountain,
  Calendar,
  Package,
  Settings,
  TrendingUp,
  LogOut,
  ChevronLeft,
  Mail,
  Phone,
  Check,
  X,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function AdminBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<any[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const adminToken = localStorage.getItem("admin_authenticated");
    if (adminToken !== "true") {
      router.push("/admin");
      return;
    }
    setIsAuthenticated(true);

    const storedBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(storedBookings.sort((a: any, b: any) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    ));
  }, [router]);

  const updateBookingStatus = (bookingId: string, status: string) => {
    const updatedBookings = bookings.map((b) =>
      b.id === bookingId ? { ...b, status } : b
    );
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  };

  const deleteBooking = (bookingId: string) => {
    if (!confirm("Biztosan törölni szeretnéd ezt a foglalást?")) return;
    const updatedBookings = bookings.filter((b) => b.id !== bookingId);
    setBookings(updatedBookings);
    localStorage.setItem("bookings", JSON.stringify(updatedBookings));
  };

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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Függőben</Badge>;
      case "confirmed":
        return <Badge className="bg-green-100 text-green-800">Visszaigazolva</Badge>;
      case "cancelled":
        return <Badge className="bg-red-100 text-red-800">Lemondva</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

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
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-sidebar-accent"
          >
            <Package className="h-5 w-5" />
            Túrák
          </Link>
          <Link
            href="/admin/foglalasok"
            className="flex items-center gap-3 rounded-lg bg-sidebar-accent px-3 py-2 text-sidebar-accent-foreground"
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
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/admin">
              <ChevronLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="font-montserrat text-3xl font-bold">Foglalások</h1>
            <p className="text-muted-foreground">
              {bookings.length} foglalás összesen
            </p>
          </div>
        </div>

        {/* Bookings List */}
        <div className="mt-8 space-y-4">
          {bookings.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Calendar className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 font-semibold">Nincs foglalás</h3>
                <p className="text-muted-foreground">
                  A foglalások itt fognak megjelenni.
                </p>
              </CardContent>
            </Card>
          ) : (
            bookings.map((booking) => (
              <Card key={booking.id}>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-3">
                      {booking.customerName}
                      {getStatusBadge(booking.status)}
                    </CardTitle>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Foglalás: {format(new Date(booking.createdAt), "yyyy. MMM d. HH:mm", { locale: hu })}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Select
                      value={booking.status}
                      onValueChange={(value) =>
                        updateBookingStatus(booking.id, value)
                      }
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Függőben</SelectItem>
                        <SelectItem value="confirmed">Visszaigazolva</SelectItem>
                        <SelectItem value="cancelled">Lemondva</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive"
                      onClick={() => deleteBooking(booking.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Túra
                      </p>
                      <p className="font-medium">{booking.tourTitle}</p>
                      {booking.startDate && (
                        <p className="text-sm text-muted-foreground">
                          {format(new Date(booking.startDate), "yyyy. MMM d.", {
                            locale: hu,
                          })}
                        </p>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Résztvevők
                      </p>
                      <p className="font-medium">{booking.participantsCount} fő</p>
                      <p className="text-sm text-muted-foreground">
                        {new Intl.NumberFormat("hu-HU").format(booking.totalPrice)} Ft
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">
                        Kapcsolat
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <Mail className="h-4 w-4" />
                        <a
                          href={`mailto:${booking.customerEmail}`}
                          className="hover:underline"
                        >
                          {booking.customerEmail}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Phone className="h-4 w-4" />
                        <a
                          href={`tel:${booking.customerPhone}`}
                          className="hover:underline"
                        >
                          {booking.customerPhone}
                        </a>
                      </div>
                    </div>
                  </div>
                  {booking.specialRequests && (
                    <div className="mt-4 rounded-lg bg-muted p-3">
                      <p className="text-sm font-medium">Megjegyzés:</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.specialRequests}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
