"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Mountain,
  Calendar,
  Users,
  TrendingUp,
  Package,
  Settings,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminLogin } from "./admin-login";

// Simple admin auth check (later replace with Supabase Auth)
function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const adminToken = localStorage.getItem("admin_authenticated");
    setIsAuthenticated(adminToken === "true");
  }, []);

  const login = (password: string) => {
    // Simple password check - replace with real auth later
    if (password === "admin123") {
      localStorage.setItem("admin_authenticated", "true");
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("admin_authenticated");
    setIsAuthenticated(false);
  };

  return { isAuthenticated, login, logout };
}

export default function AdminDashboard() {
  const { isAuthenticated, login, logout } = useAdminAuth();
  const [bookings, setBookings] = useState<any[]>([]);

  useEffect(() => {
    if (isAuthenticated) {
      // Load bookings from localStorage (demo)
      const storedBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      setBookings(storedBookings);
    }
  }, [isAuthenticated]);

  // Loading state
  if (isAuthenticated === null) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  // Login screen
  if (!isAuthenticated) {
    return <AdminLogin onLogin={login} />;
  }

  // Stats
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === "pending").length;
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const totalParticipants = bookings.reduce(
    (sum, b) => sum + (b.participantsCount || 0),
    0
  );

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
            className="flex items-center gap-3 rounded-lg bg-sidebar-accent px-3 py-2 text-sidebar-accent-foreground"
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
            className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-sidebar-accent"
          >
            <Calendar className="h-5 w-5" />
            Foglalások
            {pendingBookings > 0 && (
              <span className="ml-auto rounded-full bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">
                {pendingBookings}
              </span>
            )}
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
        <h1 className="font-montserrat text-3xl font-bold">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Üdvözöljük az admin felületen!
        </p>

        {/* Stats Cards */}
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Összes foglalás
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalBookings}</div>
              <p className="text-xs text-muted-foreground">
                {pendingBookings} függőben
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Résztvevők
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalParticipants}</div>
              <p className="text-xs text-muted-foreground">összes utas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                Bevétel
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Intl.NumberFormat("hu-HU").format(totalRevenue)} Ft
              </div>
              <p className="text-xs text-muted-foreground">összes foglalás</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Aktív túrák</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6</div>
              <p className="text-xs text-muted-foreground">a kínálatban</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Bookings */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Legutóbbi foglalások</CardTitle>
          </CardHeader>
          <CardContent>
            {bookings.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Még nincs foglalás.
              </p>
            ) : (
              <div className="space-y-4">
                {bookings.slice(0, 5).map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between rounded-lg border p-4"
                  >
                    <div>
                      <p className="font-medium">{booking.customerName}</p>
                      <p className="text-sm text-muted-foreground">
                        {booking.tourTitle}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        {new Intl.NumberFormat("hu-HU").format(booking.totalPrice)} Ft
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {booking.participantsCount} fő
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {bookings.length > 0 && (
              <Button asChild variant="outline" className="mt-4 w-full">
                <Link href="/admin/foglalasok">Összes foglalás</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
