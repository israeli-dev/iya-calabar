export type Food = {
  id: number;
  name: string;
  description: string | null;
  price: number; // in kobo
  image_url: string | null;
  is_available: boolean;
};

export type Category = {
  id: number;
  name: string;
  sort_order: number;
  foods: Food[];
};

export type AuthState = { error?: string; message?: string } | null;