import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const descripcion =
  "Oscar Pablo Morales Zuñiga: física computacional (FCFM-BUAP) e ingeniería de software (UVEG). Simulación MPI con CMS Open Data, espectroscopía estelar, plataformas web en producción con LiminalCoded.";

export const metadata = {
  title: "Oscar Pablo Morales Zuñiga · Física Computacional e Ingeniería de Software",
  description: descripcion,
  authors: [{ name: "Oscar Pablo Morales Zuñiga" }],
  openGraph: {
    title: "Oscar Pablo Morales Zuñiga · Portafolio",
    description: descripcion,
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-slate-900`}>
        <main>{children}</main>
      </body>
    </html>
  );
}
