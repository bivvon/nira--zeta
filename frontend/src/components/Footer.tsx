import Link from "next/link";

/**
 * Footer component for Nira Vault
 * Features cross-chain lending branding and links
 */
export default function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-nira-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">N</span>
            </div>
            <span className="text-sm text-muted-foreground">
              © 2024 Nira Vault - Global Cross-Chain Lending
            </span>
          </div>
          
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <Link href="/dashboard" className="hover:text-foreground transition-colors">
              Dashboard
            </Link>
            <Link href="/vaults/usdc-multichain" className="hover:text-foreground transition-colors">
              Vaults
            </Link>
            <Link href="/cross-chain" className="hover:text-foreground transition-colors">
              Cross-Chain
            </Link>
            <a 
              href="https://docs.zetachain.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              ZetaChain Docs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}