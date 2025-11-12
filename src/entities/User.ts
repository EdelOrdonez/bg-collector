// User entity
// Represents a user profile in the application

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  country?: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserInsert {
  first_name: string;
  last_name: string;
  email: string;
  country?: string | null;
}

export interface UserUpdate {
  first_name?: string;
  last_name?: string;
  email?: string;
  country?: string | null;
}
