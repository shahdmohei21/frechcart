export interface CheckoutSessionResponse {
  status: "success" | "error";
  message?: string;
  session: {
    url: string;
    success_url: string;
    cancel_url: string;
  };
}
