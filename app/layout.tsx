import type { Metadata } from "next";
import "../styles/globals.css";
import Background from "../components/UI/Background";
import EmotionRegistry from "@/components/EmotionRegistry";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "EMA - Wishes",
  description: "Write your own EMA",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <EmotionRegistry>
          <Providers>
            <Background>{children}</Background>
          </Providers>
        </EmotionRegistry>
      </body>
    </html>
  );
}
