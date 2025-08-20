import type { Metadata } from "next";

// CSS global e libs (carregam uma vez só)
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

// Client component só para inicializar JS do Bootstrap
import BootstrapClient from "./bootstrap.client";

export const metadata: Metadata = {
  title: "Aquarius Calçados",
  description: "E-commerce Aquarius Calçados",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
