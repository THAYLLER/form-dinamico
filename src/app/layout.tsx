import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, Plus, FileText, BarChart3 } from "lucide-react";

export const metadata: Metadata = {
  title: "Formulários Dinâmicos",
  description: "Crie formulários interativos com lógica condicional",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-background font-sans antialiased">
        <nav className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center space-x-2">
                <Home className="w-6 h-6 text-blue-600" />
                <span className="font-bold text-xl text-gray-900">
                  Formulários Dinâmicos
                </span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-4">
                <Link href="/builder">
                  <Button variant="ghost" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Criar
                  </Button>
                </Link>
                <Link href="/forms">
                  <Button variant="ghost" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Formulários
                  </Button>
                </Link>
                <Link href="/responses">
                  <Button variant="ghost" size="sm">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Respostas
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        
        <main>{children}</main>
      </body>
    </html>
  );
}
