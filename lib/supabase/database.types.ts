export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: {
          extensions?: Json;
          operationName?: string;
          query?: string;
          variables?: Json;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      applications: {
        Row: {
          applicant_id: string;
          created_at: string;
          id: string;
          pesan: string | null;
          request_id: string;
          status: Database["public"]["Enums"]["application_status"];
          updated_at: string;
        };
        Insert: {
          applicant_id: string;
          created_at?: string;
          id?: string;
          pesan?: string | null;
          request_id: string;
          status?: Database["public"]["Enums"]["application_status"];
          updated_at?: string;
        };
        Update: {
          applicant_id?: string;
          created_at?: string;
          id?: string;
          pesan?: string | null;
          request_id?: string;
          status?: Database["public"]["Enums"]["application_status"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "applications_applicant_id_fkey";
            columns: ["applicant_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "applications_request_id_fkey";
            columns: ["request_id"];
            isOneToOne: false;
            referencedRelation: "csr_requests";
            referencedColumns: ["id"];
          },
        ];
      };
      badges: {
        Row: {
          awarded_at: string;
          company_id: string;
          deskripsi: string | null;
          id: string;
          tipe_badge: string;
        };
        Insert: {
          awarded_at?: string;
          company_id: string;
          deskripsi?: string | null;
          id?: string;
          tipe_badge: string;
        };
        Update: {
          awarded_at?: string;
          company_id?: string;
          deskripsi?: string | null;
          id?: string;
          tipe_badge?: string;
        };
        Relationships: [
          {
            foreignKeyName: "badges_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "badges_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "leaderboard_view";
            referencedColumns: ["company_id"];
          },
        ];
      };
      companies: {
        Row: {
          alamat: string | null;
          created_at: string;
          deskripsi: string | null;
          id: string;
          kecamatan: string | null;
          lat: number | null;
          lng: number | null;
          logo_url: string | null;
          nama_perusahaan: string;
          profile_id: string;
          sektor: string | null;
          updated_at: string;
        };
        Insert: {
          alamat?: string | null;
          created_at?: string;
          deskripsi?: string | null;
          id?: string;
          kecamatan?: string | null;
          lat?: number | null;
          lng?: number | null;
          logo_url?: string | null;
          nama_perusahaan: string;
          profile_id: string;
          sektor?: string | null;
          updated_at?: string;
        };
        Update: {
          alamat?: string | null;
          created_at?: string;
          deskripsi?: string | null;
          id?: string;
          kecamatan?: string | null;
          lat?: number | null;
          lng?: number | null;
          logo_url?: string | null;
          nama_perusahaan?: string;
          profile_id?: string;
          sektor?: string | null;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "companies_profile_id_fkey";
            columns: ["profile_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      csr_reports: {
        Row: {
          catatan_verifikasi: string | null;
          company_id: string;
          created_at: string;
          deskripsi: string | null;
          id: string;
          is_non_finansial: boolean;
          judul: string;
          kategori: string;
          lat: number | null;
          lng: number | null;
          lokasi_desa: string | null;
          lokasi_kecamatan: string;
          nominal: number | null;
          penerima_manfaat: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database["public"]["Enums"]["report_status"];
          tanggal_pelaksanaan: string;
          updated_at: string;
        };
        Insert: {
          catatan_verifikasi?: string | null;
          company_id: string;
          created_at?: string;
          deskripsi?: string | null;
          id?: string;
          is_non_finansial?: boolean;
          judul: string;
          kategori: string;
          lat?: number | null;
          lng?: number | null;
          lokasi_desa?: string | null;
          lokasi_kecamatan: string;
          nominal?: number | null;
          penerima_manfaat?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database["public"]["Enums"]["report_status"];
          tanggal_pelaksanaan: string;
          updated_at?: string;
        };
        Update: {
          catatan_verifikasi?: string | null;
          company_id?: string;
          created_at?: string;
          deskripsi?: string | null;
          id?: string;
          is_non_finansial?: boolean;
          judul?: string;
          kategori?: string;
          lat?: number | null;
          lng?: number | null;
          lokasi_desa?: string | null;
          lokasi_kecamatan?: string;
          nominal?: number | null;
          penerima_manfaat?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database["public"]["Enums"]["report_status"];
          tanggal_pelaksanaan?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "csr_reports_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "csr_reports_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "leaderboard_view";
            referencedColumns: ["company_id"];
          },
          {
            foreignKeyName: "csr_reports_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      csr_requests: {
        Row: {
          created_at: string;
          deskripsi: string;
          estimasi_anggaran: number | null;
          id: string;
          judul: string;
          kategori: string;
          lokasi_desa: string | null;
          lokasi_kecamatan: string;
          posted_by: string;
          status: Database["public"]["Enums"]["request_status"];
          tipe: Database["public"]["Enums"]["request_type"];
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          deskripsi: string;
          estimasi_anggaran?: number | null;
          id?: string;
          judul: string;
          kategori: string;
          lokasi_desa?: string | null;
          lokasi_kecamatan: string;
          posted_by: string;
          status?: Database["public"]["Enums"]["request_status"];
          tipe: Database["public"]["Enums"]["request_type"];
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          deskripsi?: string;
          estimasi_anggaran?: number | null;
          id?: string;
          judul?: string;
          kategori?: string;
          lokasi_desa?: string | null;
          lokasi_kecamatan?: string;
          posted_by?: string;
          status?: Database["public"]["Enums"]["request_status"];
          tipe?: Database["public"]["Enums"]["request_type"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "csr_requests_posted_by_fkey";
            columns: ["posted_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
        ];
      };
      evidence_files: {
        Row: {
          file_type: Database["public"]["Enums"]["evidence_type"];
          file_url: string;
          id: string;
          report_id: string;
          uploaded_at: string;
        };
        Insert: {
          file_type?: Database["public"]["Enums"]["evidence_type"];
          file_url: string;
          id?: string;
          report_id: string;
          uploaded_at?: string;
        };
        Update: {
          file_type?: Database["public"]["Enums"]["evidence_type"];
          file_url?: string;
          id?: string;
          report_id?: string;
          uploaded_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "evidence_files_report_id_fkey";
            columns: ["report_id"];
            isOneToOne: false;
            referencedRelation: "csr_reports";
            referencedColumns: ["id"];
          },
        ];
      };
      job_applications: {
        Row: {
          applicant_id: string;
          created_at: string;
          cv_url: string | null;
          id: string;
          job_id: string;
          pesan: string | null;
          status: Database["public"]["Enums"]["application_status"];
        };
        Insert: {
          applicant_id: string;
          created_at?: string;
          cv_url?: string | null;
          id?: string;
          job_id: string;
          pesan?: string | null;
          status?: Database["public"]["Enums"]["application_status"];
        };
        Update: {
          applicant_id?: string;
          created_at?: string;
          cv_url?: string | null;
          id?: string;
          job_id?: string;
          pesan?: string | null;
          status?: Database["public"]["Enums"]["application_status"];
        };
        Relationships: [
          {
            foreignKeyName: "job_applications_applicant_id_fkey";
            columns: ["applicant_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "job_applications_job_id_fkey";
            columns: ["job_id"];
            isOneToOne: false;
            referencedRelation: "job_postings";
            referencedColumns: ["id"];
          },
        ];
      };
      job_postings: {
        Row: {
          company_id: string;
          created_at: string;
          deskripsi: string;
          id: string;
          judul: string;
          kategori: string | null;
          lokasi_kecamatan: string | null;
          status: Database["public"]["Enums"]["job_status"];
          updated_at: string;
        };
        Insert: {
          company_id: string;
          created_at?: string;
          deskripsi: string;
          id?: string;
          judul: string;
          kategori?: string | null;
          lokasi_kecamatan?: string | null;
          status?: Database["public"]["Enums"]["job_status"];
          updated_at?: string;
        };
        Update: {
          company_id?: string;
          created_at?: string;
          deskripsi?: string;
          id?: string;
          judul?: string;
          kategori?: string | null;
          lokasi_kecamatan?: string | null;
          status?: Database["public"]["Enums"]["job_status"];
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "job_postings_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "companies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "job_postings_company_id_fkey";
            columns: ["company_id"];
            isOneToOne: false;
            referencedRelation: "leaderboard_view";
            referencedColumns: ["company_id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          created_at: string;
          full_name: string;
          id: string;
          kecamatan: string | null;
          phone: string | null;
          role: Database["public"]["Enums"]["user_role"];
          updated_at: string;
        };
        Insert: {
          avatar_url?: string | null;
          created_at?: string;
          full_name: string;
          id: string;
          kecamatan?: string | null;
          phone?: string | null;
          role: Database["public"]["Enums"]["user_role"];
          updated_at?: string;
        };
        Update: {
          avatar_url?: string | null;
          created_at?: string;
          full_name?: string;
          id?: string;
          kecamatan?: string | null;
          phone?: string | null;
          role?: Database["public"]["Enums"]["user_role"];
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      leaderboard_view: {
        Row: {
          company_id: string | null;
          logo_url: string | null;
          nama_perusahaan: string | null;
          sektor: string | null;
          total_nominal: number | null;
          total_program: number | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      current_user_role: {
        Args: never;
        Returns: Database["public"]["Enums"]["user_role"];
      };
    };
    Enums: {
      application_status: "applied" | "accepted" | "rejected";
      evidence_type:
        | "foto"
        | "kuitansi"
        | "bukti_transfer"
        | "surat_rekomendasi"
        | "lainnya";
      job_status: "open" | "closed";
      report_status: "pending" | "verified" | "rejected";
      request_status: "open" | "matched" | "closed";
      request_type: "kebutuhan" | "tawaran";
      user_role: "pemerintah" | "perusahaan" | "masyarakat";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {
      application_status: ["applied", "accepted", "rejected"],
      evidence_type: [
        "foto",
        "kuitansi",
        "bukti_transfer",
        "surat_rekomendasi",
        "lainnya",
      ],
      job_status: ["open", "closed"],
      report_status: ["pending", "verified", "rejected"],
      request_status: ["open", "matched", "closed"],
      request_type: ["kebutuhan", "tawaran"],
      user_role: ["pemerintah", "perusahaan", "masyarakat"],
    },
  },
} as const;
