export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string | null
          id: string
          pin_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          pin_hash: string
        }
        Update: {
          created_at?: string | null
          id?: string
          pin_hash?: string
        }
        Relationships: []
      }
      categories: {
        Row: {
          created_at: string | null
          id: string
          name: string
          prefix: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          prefix: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          prefix?: string
        }
        Relationships: []
      }
      estimates: {
        Row: {
          created_at: string
          customer_name: string | null
          customer_phone: string | null
          discount_amount: number
          discount_enabled: boolean
          discount_type: string
          discount_value: number
          extra_amount: number
          extra_charges_amount: number | null
          extra_charges_enabled: boolean | null
          extra_charges_label: string | null
          extra_charges_total: number | null
          extra_enabled: boolean
          extra_label: string | null
          grand_total: number
          gst_amount: number
          gst_enabled: boolean
          gst_percentage: number | null
          gst_rate: number
          id: string
          items: NonNullable<Json>
          store_snapshot: Json | null
          subtotal: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          discount_amount?: number
          discount_enabled?: boolean
          discount_type?: string
          discount_value?: number
          extra_amount?: number
          extra_charges_amount?: number | null
          extra_charges_enabled?: boolean | null
          extra_charges_label?: string | null
          extra_charges_total?: number | null
          extra_enabled?: boolean
          extra_label?: string | null
          grand_total?: number
          gst_amount?: number
          gst_enabled?: boolean
          gst_percentage?: number | null
          gst_rate?: number
          id?: string
          items?: NonNullable<Json>
          store_snapshot?: Json | null
          subtotal?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          customer_name?: string | null
          customer_phone?: string | null
          discount_amount?: number
          discount_enabled?: boolean
          discount_type?: string
          discount_value?: number
          extra_amount?: number
          extra_charges_amount?: number | null
          extra_charges_enabled?: boolean | null
          extra_charges_label?: string | null
          extra_charges_total?: number | null
          extra_enabled?: boolean
          extra_label?: string | null
          grand_total?: number
          gst_amount?: number
          gst_enabled?: boolean
          gst_percentage?: number | null
          gst_rate?: number
          id?: string
          items?: NonNullable<Json>
          store_snapshot?: Json | null
          subtotal?: number
          updated_at?: string
        }
        Relationships: []
      }
      google_drive_tokens: {
        Row: {
          access_token: string
          created_at: string
          expires_at: string
          id: string
          refresh_token: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          created_at?: string
          expires_at: string
          id?: string
          refresh_token: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          created_at?: string
          expires_at?: string
          id?: string
          refresh_token?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      item_code_counters: {
        Row: {
          category_id: string
          created_at: string | null
          current_letter: string | null
          current_number: number
          id: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string | null
          current_letter?: string | null
          current_number?: number
          id?: string
        }
        Update: {
          category_id?: string
          created_at?: string | null
          current_letter?: string | null
          current_number?: number
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "item_code_counters_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: true
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      item_pieces: {
        Row: {
          cost_price: number | null
          created_at: string
          date_added: string
          date_sold: string | null
          id: string
          notes: string | null
          piece_code: string
          sold_price: number | null
          status: string
          subcategory_id: string
        }
        ComputedFields: never
        Insert: {
          cost_price?: number | null
          created_at?: string
          date_added?: string
          date_sold?: string | null
          id?: string
          notes?: string | null
          piece_code: string
          sold_price?: number | null
          status?: string
          subcategory_id: string
        }
        Update: {
          cost_price?: number | null
          created_at?: string
          date_added?: string
          date_sold?: string | null
          id?: string
          notes?: string | null
          piece_code?: string
          sold_price?: number | null
          status?: string
          subcategory_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "item_pieces_subcategory_id_fkey"
            columns: ["subcategory_id"]
            isOneToOne: false
            referencedRelation: "subcategories"
            referencedColumns: ["id"]
          },
        ]
      }
      items: {
        Row: {
          category_id: string
          color_code: string | null
          cost_price: number | null
          created_at: string | null
          id: string
          item_code: string
          item_name: string
          old_price: number | null
          particulars: string | null
          price: number | null
          price_revised_at: string | null
          rate_label_printed_at: string | null
          rfid_epc: string | null
          size: string | null
          sold_date: string | null
          sold_price: number | null
          status: string
          stock_print_hidden: boolean | null
          weight: string | null
          woo_product_id: number | null
        }
        ComputedFields: never
        Insert: {
          category_id: string
          color_code?: string | null
          cost_price?: number | null
          created_at?: string | null
          id?: string
          item_code: string
          item_name: string
          old_price?: number | null
          particulars?: string | null
          price?: number | null
          price_revised_at?: string | null
          rate_label_printed_at?: string | null
          rfid_epc?: string | null
          size?: string | null
          sold_date?: string | null
          sold_price?: number | null
          status?: string
          stock_print_hidden?: boolean | null
          weight?: string | null
          woo_product_id?: number | null
        }
        Update: {
          category_id?: string
          color_code?: string | null
          cost_price?: number | null
          created_at?: string | null
          id?: string
          item_code?: string
          item_name?: string
          old_price?: number | null
          particulars?: string | null
          price?: number | null
          price_revised_at?: string | null
          rate_label_printed_at?: string | null
          rfid_epc?: string | null
          size?: string | null
          sold_date?: string | null
          sold_price?: number | null
          status?: string
          stock_print_hidden?: boolean | null
          weight?: string | null
          woo_product_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_catalogs: {
        Row: {
          created_at: string
          id: string
          name: string
          settings: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          settings?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      store_settings: {
        Row: {
          id: string
          store_address: string
          store_gst_number: string
          store_name: string
          store_phone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          store_address?: string
          store_gst_number?: string
          store_name?: string
          store_phone?: string
          updated_at?: string
        }
        Update: {
          id?: string
          store_address?: string
          store_gst_number?: string
          store_name?: string
          store_phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      subcategories: {
        Row: {
          category_id: string
          created_at: string
          default_price: number | null
          height: string | null
          id: string
          image_url: string | null
          subcategory_name: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          default_price?: number | null
          height?: string | null
          id?: string
          image_url?: string | null
          subcategory_name: string
        }
        Update: {
          category_id?: string
          created_at?: string
          default_price?: number | null
          height?: string | null
          id?: string
          image_url?: string | null
          subcategory_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "subcategories_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      subcategory_images: {
        Row: {
          created_at: string
          id: string
          image_url: string
          label: string
          sort_order: number
          subcategory_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          label?: string
          sort_order?: number
          subcategory_id: string
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          label?: string
          sort_order?: number
          subcategory_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subcategory_images_subcategory_id_fkey"
            columns: ["subcategory_id"]
            isOneToOne: false
            referencedRelation: "subcategories"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_next_item_code: {
        Args: { p_category_id: string }
        Returns: string
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
