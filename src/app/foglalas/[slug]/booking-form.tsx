"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { hu } from "date-fns/locale";
import { Calendar, Users, CreditCard, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tour, TourDate } from "@/lib/supabase/types";

type Props = {
  tour: Tour;
  upcomingDates: TourDate[];
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("hu-HU").format(price) + " Ft";
}

export function BookingForm({ tour, upcomingDates }: Props) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedDateId, setSelectedDateId] = useState<string>("");
  const [participantsCount, setParticipantsCount] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const selectedDate = upcomingDates.find((d) => d.id === selectedDateId);
  const totalPrice = tour.price * participantsCount;

  const maxParticipants = selectedDate
    ? Math.min(selectedDate.available_spots, tour.max_participants)
    : tour.max_participants;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDateId) {
      alert("Kérlek válassz időpontot!");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call - later this will be Supabase
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Store booking in localStorage for now (demo)
    const booking = {
      id: Math.random().toString(36).substr(2, 9),
      tourId: tour.id,
      tourTitle: tour.title,
      tourDateId: selectedDateId,
      startDate: selectedDate?.start_date,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      participantsCount,
      totalPrice,
      specialRequests: formData.specialRequests,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    const existingBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );
    localStorage.setItem(
      "bookings",
      JSON.stringify([...existingBookings, booking])
    );

    // Redirect to success page
    router.push(`/foglalas/sikeres?id=${booking.id}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Date Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Időpont választás
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select value={selectedDateId} onValueChange={setSelectedDateId}>
            <SelectTrigger>
              <SelectValue placeholder="Válassz időpontot" />
            </SelectTrigger>
            <SelectContent>
              {upcomingDates.map((date) => (
                <SelectItem key={date.id} value={date.id}>
                  {format(new Date(date.start_date), "yyyy. MMMM d.", {
                    locale: hu,
                  })}{" "}
                  - {date.available_spots} szabad hely
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Participants */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            Résztvevők száma
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Select
            value={participantsCount.toString()}
            onValueChange={(v) => setParticipantsCount(Number(v))}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[...Array(maxParticipants)].map((_, i) => (
                <SelectItem key={i + 1} value={(i + 1).toString()}>
                  {i + 1} fő
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="mt-2 text-sm text-muted-foreground">
            Ár/fő: {formatPrice(tour.price)}
          </p>
        </CardContent>
      </Card>

      {/* Contact Info */}
      <Card>
        <CardHeader>
          <CardTitle>Kapcsolattartó adatai</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Teljes név *</Label>
            <Input
              id="name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Kovács János"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">E-mail cím *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="kovacs.janos@example.com"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">Telefonszám *</Label>
            <Input
              id="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="+36 30 123 4567"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialRequests">
              Megjegyzés, különleges igények
            </Label>
            <Textarea
              id="specialRequests"
              value={formData.specialRequests}
              onChange={(e) =>
                setFormData({ ...formData, specialRequests: e.target.value })
              }
              placeholder="Pl. étrendi megkötések, egészségügyi információk..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="bg-muted">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-primary" />
            Összesítő
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between">
            <span>Túra</span>
            <span className="font-medium">{tour.title}</span>
          </div>
          {selectedDate && (
            <div className="flex justify-between">
              <span>Időpont</span>
              <span className="font-medium">
                {format(new Date(selectedDate.start_date), "yyyy. MMM d.", {
                  locale: hu,
                })}
              </span>
            </div>
          )}
          <div className="flex justify-between">
            <span>Résztvevők</span>
            <span className="font-medium">{participantsCount} fő</span>
          </div>
          <div className="flex justify-between">
            <span>Ár/fő</span>
            <span className="font-medium">{formatPrice(tour.price)}</span>
          </div>
          <Separator />
          <div className="flex justify-between text-lg font-bold">
            <span>Összesen</span>
            <span className="text-primary">{formatPrice(totalPrice)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Payment Info */}
      <Card>
        <CardContent className="pt-6">
          <h4 className="font-semibold">Fizetési információk</h4>
          <p className="mt-2 text-sm text-muted-foreground">
            A foglalás leadása után e-mailben küldjük a fizetési instrukciókat.
            A hely a foglalási díj (teljes összeg 30%-a) beérkezését követően
            válik biztosítottá.
          </p>
          <div className="mt-4 rounded-lg bg-muted p-4">
            <p className="text-sm font-medium">
              Foglalási díj: {formatPrice(Math.round(totalPrice * 0.3))}
            </p>
            <p className="text-sm text-muted-foreground">
              Fennmaradó összeg: {formatPrice(Math.round(totalPrice * 0.7))} (a
              túra előtt 14 nappal)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={isSubmitting || !selectedDateId}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Foglalás feldolgozása...
          </>
        ) : (
          "Foglalás elküldése"
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        A foglalás elküldésével elfogadod az{" "}
        <a href="/aszf" className="underline hover:text-foreground">
          Általános Szerződési Feltételeket
        </a>{" "}
        és az{" "}
        <a href="/adatvedelem" className="underline hover:text-foreground">
          Adatvédelmi tájékoztatót
        </a>
        .
      </p>
    </form>
  );
}
