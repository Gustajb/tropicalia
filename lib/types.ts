
export type AdminRole = "global_admin" | "institution_admin" | "teacher";

export type Institution = {
  id: string;
  name: string;
  cnpj?: string | null;
  email?: string | null;
  phone?: string | null;
  city?: string | null;
  state?: string | null;
  active?: boolean;
  created_at?: string;
};

export type Player = {
  id: string;
  name: string;
  email: string;
  player_name?: string | null;
  enrollment_number?: string | null;
  institution_id?: string | null;
  class_id?: string | null;
  active?: boolean;
};

export type Mission = {
  id: string;
  title: string;
  description: string;
  reward_score: number;
  mission_order: number;
  active: boolean;
};

export type Question = {
  id: string;
  title?: string | null;
  question_text: string;
  question_type: string;
  difficulty: string;
  media_url?: string | null;
  image_url?: string | null;
  video_url?: string | null;
  active: boolean;
};
