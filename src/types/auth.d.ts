export interface AuthResponse {
  token?: string;
  user?: User;
  message?: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phone?: string;
}
