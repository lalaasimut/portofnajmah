export interface Project {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  link: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Award {
  id: string;
  title: string;
  year: number;
  description: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export interface About {
  id: string;
  bio_text: string;
  skills: string[];
  created_at?: string;
  updated_at?: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}