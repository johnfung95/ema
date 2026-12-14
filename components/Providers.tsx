"use client";

import { EmaProvider } from "@/contexts/EmaContext";
import { LoadingProvider } from "@/contexts/LoadingContext";
import { SessionProvider } from "next-auth/react";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <LoadingProvider>
        <EmaProvider>{children}</EmaProvider>
      </LoadingProvider>
    </SessionProvider>
  );
}
