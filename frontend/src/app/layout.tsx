import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Nira Vault - Global Cross-Chain Lending",
  description: "Connect chains for universal lending. Pool USDC from multiple blockchains using ZetaChain's Universal Smart Contracts.",
  keywords: "cross-chain, lending, DeFi, ZetaChain, USDC, blockchain, yield farming",
  authors: [{ name: "Nira Vault Team" }],
  openGraph: {
    title: "Nira Vault - Global Cross-Chain Lending",
    description: "Connect chains for universal lending. Pool USDC from multiple blockchains using ZetaChain's Universal Smart Contracts.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nira Vault - Global Cross-Chain Lending",
    description: "Connect chains for universal lending. Pool USDC from multiple blockchains using ZetaChain's Universal Smart Contracts.",
  },
};

/**
 * Root layout for the Nira Vault Next.js app
 * 
 * @param props - { object } - The props for the RootLayout component
 * @param props.children - { React.ReactNode } - The children to wrap
 * @returns The wrapped children with global providers and styling
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        <Providers>
          <div className="flex min-h-screen flex-col">
            {children}
            <Footer />
          </div>
          <Chatbot />
          <Toaster 
            position="bottom-right" 
            expand={true}
            richColors
            closeButton
            toastOptions={{
              style: {
                background: 'hsl(var(--background))',
                border: '1px solid hsl(var(--border))',
                color: 'hsl(var(--foreground))',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
