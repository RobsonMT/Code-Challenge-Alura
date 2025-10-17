import type { Metadata } from "next";
import { Chakra_Petch } from "next/font/google";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-chakra-petch",
});

// Boas Práticas de SEO (Metadata API)
export const metadata: Metadata = {
  title: "Fernanda Mascheti | Ensino de Programação, Front-end, Back-end e IA",
  description:
    "Engenheira de Computação e Professora. Ensino programação e pensamento computacional para estudantes. Projetos em Front-end, Back-end e IA.",
  keywords: [
    "Programação",
    "Ensino",
    "Front-end",
    "Back-end",
    "IA",
    "Next.js",
    "TypeScript",
  ],
  openGraph: {
    title: "Fernanda Mascheti - Engenheira e Professora",
    description: "Conectando o ensino de programação com o mundo real.",
    url: "https://seusite.com.br",
    type: "website",
  },
  alternates: {
    canonical: "https://seusite.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${chakraPetch.className} font-sans text-gray-900 antialiased min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
