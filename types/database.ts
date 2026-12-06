/**
 * Supabase database types (PLACEHOLDER, Phase 1).
 *
 * These describe the tables we expect to create in Phase 2 (real bookings).
 * Regenerate with `supabase gen types typescript` once a project exists.
 * Nothing in the UI reads or writes these tables yet.
 */
export interface Database {
  public: {
    Tables: {
      room_types: {
        Row: {
          id: string;
          slug: string;
          name_mn: string;
          name_en: string;
          description_mn: string | null;
          description_en: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["room_types"]["Row"], "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["room_types"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

export type RoomTypeRow = Database["public"]["Tables"]["room_types"]["Row"];
