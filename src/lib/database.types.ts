/**
 * Supabase ma'lumotlar bazasi sxemasining TypeScript ko'rinishi.
 * `supabase/schema.sql` bilan bir xil bo'lishi kerak.
 */

export interface Database {
  public: {
    Tables: {
      repos: {
        Row: {
          id: string;
          repo_full_name: string;
          github_url: string;
          title_uz: string;
          summary_uz: string;
          why_useful_uz: string;
          language: string | null;
          stars: number;
          tags: string[];
          trending_date: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          repo_full_name: string;
          github_url: string;
          title_uz: string;
          summary_uz: string;
          why_useful_uz: string;
          language?: string | null;
          stars?: number;
          tags?: string[];
          trending_date?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          repo_full_name?: string;
          github_url?: string;
          title_uz?: string;
          summary_uz?: string;
          why_useful_uz?: string;
          language?: string | null;
          stars?: number;
          tags?: string[];
          trending_date?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      bookmarks: {
        Row: {
          id: string;
          user_id: string;
          repo_full_name: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          repo_full_name: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          repo_full_name?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      comments: {
        Row: {
          id: string;
          user_id: string;
          author_name: string;
          repo_full_name: string;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          author_name: string;
          repo_full_name: string;
          content: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          author_name?: string;
          repo_full_name?: string;
          content?: string;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: { [_ in never]: never };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
}
