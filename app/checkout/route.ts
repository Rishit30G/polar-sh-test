import { Checkout } from "@polar-sh/nextjs";
import { NextRequest } from "next/server";

export const GET = async (request: NextRequest) => {

  return Checkout({
    accessToken: process.env.POLAR_ACCESS_TOKEN,
    server: "sandbox", 
    theme: "dark",
    successUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
  })(request);
};
