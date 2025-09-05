'use client'

import { useRouter } from "next/navigation";

export default function Success() {

  const router = useRouter();

  setTimeout(() => {
    router.push("/");
  }, 3000);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Payment Successful!</h1>
      <p>Thank you for your purchase.</p>
    </div>
  )
}
