import type { Metadata } from "next";
import { Bebas_Neue, Poppins, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas-neue",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Controle de Pacientes e Origem | Dabliu Digital",
  description:
    "Descubra de onde vêm seus pacientes e qual canal realmente converte. Planilha pronta pra usar, sem fórmula, sem instalação. R$ 97 à vista.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${bebasNeue.variable} ${poppins.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-bg font-body text-text antialiased">{children}</body>
    </html>
  );
}
