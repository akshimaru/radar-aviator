import type { Metadata } from "next";
import { IBM_Plex_Mono, Sora } from "next/font/google";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Radar Aviator | Análise Estatística de Risco",
  description:
    "Radar Aviator transforma prints do histórico do Aviator em leitura estatística visual com volatilidade, frequência e simulação probabilística.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${sora.variable} ${plexMono.variable} antialiased`}>
        <TooltipProvider>
          {children}
          <Toaster
            richColors
            closeButton
            position="top-right"
            toastOptions={{
              className: "border border-white/10 bg-slate-900 text-slate-100",
            }}
          />
        </TooltipProvider>
      </body>
    </html>
  );
}

