import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clínica Majestic Estética e Saúde | Florianópolis, Balneário",
  description:
    "Harmonização facial e corporal, quiropraxia, nutrição, hipnose e massoterapia em um só endereço, perto do mar em Florianópolis. Agende sua consulta na Clínica Majestic.",
  keywords: [
    "clínica estética Florianópolis",
    "harmonização facial Balneário",
    "quiropraxia Florianópolis",
    "nutricionista Florianópolis",
    "massoterapia Florianópolis",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
