export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      tours: {
        Row: {
          id: string;
          slug: string;
          title: string;
          description: string;
          short_description: string;
          difficulty: "Könnyű" | "Közepes" | "Haladó";
          duration_days: number;
          price: number;
          max_participants: number;
          location: string;
          highlights: string[];
          included: string[];
          not_included: string[];
          images: string[];
          featured: boolean;
          active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["tours"]["Row"],
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["tours"]["Insert"]>;
      };
      tour_dates: {
        Row: {
          id: string;
          tour_id: string;
          start_date: string;
          end_date: string;
          available_spots: number;
          status: "scheduled" | "full" | "cancelled" | "completed";
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["tour_dates"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["tour_dates"]["Insert"]>;
      };
      bookings: {
        Row: {
          id: string;
          tour_date_id: string;
          customer_name: string;
          customer_email: string;
          customer_phone: string;
          participants_count: number;
          total_price: number;
          special_requests: string | null;
          status: "pending" | "confirmed" | "cancelled";
          payment_status: "pending" | "partial" | "paid" | "refunded";
          payment_method: "transfer" | "cash";
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["bookings"]["Row"],
          "id" | "created_at" | "updated_at"
        > & {
          id?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
      };
      participants: {
        Row: {
          id: string;
          booking_id: string;
          name: string;
          birth_date: string | null;
          id_number: string | null;
          emergency_contact: string | null;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["participants"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["participants"]["Insert"]>;
      };
      subscribers: {
        Row: {
          id: string;
          email: string;
          created_at: string;
        };
        Insert: Omit<
          Database["public"]["Tables"]["subscribers"]["Row"],
          "id" | "created_at"
        > & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["subscribers"]["Insert"]>;
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

// Helper types
export type Tour = Database["public"]["Tables"]["tours"]["Row"];
export type TourInsert = Database["public"]["Tables"]["tours"]["Insert"];
export type TourUpdate = Database["public"]["Tables"]["tours"]["Update"];

export type TourDate = Database["public"]["Tables"]["tour_dates"]["Row"];
export type TourDateInsert = Database["public"]["Tables"]["tour_dates"]["Insert"];
export type TourDateUpdate = Database["public"]["Tables"]["tour_dates"]["Update"];

export type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export type BookingInsert = Database["public"]["Tables"]["bookings"]["Insert"];
export type BookingUpdate = Database["public"]["Tables"]["bookings"]["Update"];

export type Participant = Database["public"]["Tables"]["participants"]["Row"];
export type ParticipantInsert = Database["public"]["Tables"]["participants"]["Insert"];
export type ParticipantUpdate = Database["public"]["Tables"]["participants"]["Update"];

export type Subscriber = Database["public"]["Tables"]["subscribers"]["Row"];
export type SubscriberInsert = Database["public"]["Tables"]["subscribers"]["Insert"];

// Extended types with relations
export type TourWithDates = Tour & {
  tour_dates: TourDate[];
};

export type BookingWithDetails = Booking & {
  tour_date: TourDate & {
    tour: Tour;
  };
  participants: Participant[];
};
