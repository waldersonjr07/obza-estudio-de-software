import type { Metadata, Viewport } from "next";
import { Geist, Space_Grotesk } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Obza · Estúdio de Software",
  description:
    "Sistemas web sob medida, sistemas de gestão, convites digitais com painel de portaria e landing pages de alta conversão.",
  metadataBase: new URL("https://obza.com.br"),
  openGraph: {
    title: "Obza · Estúdio de Software",
    description:
      "Para empresas que cansaram de adaptar a própria operação a ferramentas limitadas, e decidiram dar o próximo passo em tecnologia.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08090A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${geist.variable}`}
    >
      <body className="bg-[#08090A] text-[#F4F4F5] font-sans antialiased selection:bg-[#FFFFFF] selection:text-[#08090A]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
