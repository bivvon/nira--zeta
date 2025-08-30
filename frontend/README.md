# Nira Vault - Global Cross-Chain Lending Platform

A modern, mobile-first frontend for Nira Vault, a global cross-chain lending platform that pools USDC from multiple blockchains using ZetaChain's Universal Smart Contracts. Built for the ZetaChain X Google Cloud Buildathon.

## 🌟 Features

### Cross-Chain Lending
- **Multi-Chain Support**: Deposit USDC from Ethereum, Arbitrum, Polygon, Base, and ZetaChain
- **Universal Smart Contracts**: Powered by ZetaChain for seamless cross-chain operations
- **Real-time Portfolio Tracking**: Monitor your deposits and yields across all chains
- **AI-Powered Optimization**: Get intelligent recommendations for portfolio rebalancing

### Modern UI/UX
- **Mobile-First Design**: Responsive interface optimized for all devices
- **ZetaChain-Inspired Aesthetic**: Vibrant, surreal, blockchain-inspired design
- **Smooth Animations**: Glowing effects, chain-linking animations, and cosmic backgrounds
- **Accessibility**: ARIA labels and keyboard navigation support

### AI Integration
- **Gemini AI Chatbot**: Floating AI assistant for user support
- **Portfolio Optimization**: AI-powered recommendations for maximum yields
- **Smart Notifications**: Real-time alerts and insights

## 🚀 Tech Stack

- **Framework**: Next.js 15 with React 19
- **Styling**: Tailwind CSS with custom ZetaChain-inspired theme
- **Wallet Integration**: Coinbase CDP for seamless wallet connections
- **State Management**: TanStack Query for server state
- **UI Components**: Radix UI with custom Nira branding
- **Animations**: CSS animations and Tailwind utilities
- **Deployment**: Vercel-ready with Google Cloud support

## 🎨 Design System

### Color Palette
- **Primary**: `#4A90E2` (Vibrant blue for buttons, headers, accents)
- **Secondary**: `#50E3C2` (Teal green for highlights, success states, yields)
- **Background**: `#F8F9FA` (Light gray for main areas)
- **Text**: `#333333` (Dark gray for body text), `#FFFFFF` (White for contrasts)
- **Error**: `#FF5A5F` (Soft red for errors/warnings)

### Animations
- **Glow Effects**: Pulsing animations for interactive elements
- **Chain-Linking**: Rotating animations symbolizing cross-chain connectivity
- **Float Effects**: Subtle hover animations for cards and buttons
- **Fade Transitions**: Smooth page transitions and loading states

## 📱 Pages & Components

### Core Pages
- **Homepage**: Modular landing page with hero section and feature cards
- **Dashboard**: Cross-chain portfolio overview with AI optimization
- **Vaults**: Individual vault pages with trading interfaces
- **Cross-Chain Dashboard**: Detailed multi-chain portfolio analysis

### Key Components
- **Header**: Navigation with wallet connection and chain selector
- **Chatbot**: AI-powered floating assistant
- **VaultCard**: Cross-chain vault information display
- **TradingCard**: Deposit/withdraw interface with chain selection
- **Portfolio Overview**: Real-time cross-chain statistics

## 🔧 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or pnpm
- Coinbase CDP Project ID

### Quick Start
```bash
# Clone the repository
git clone <repository-url>
cd nira-vault-frontend

# Install dependencies
npm install

# Set up environment variables
cp env.example .env.local
# Add your Coinbase CDP Project ID to .env.local

# Start development server
npm run dev
```

### Environment Variables
```env
NEXT_PUBLIC_CDP_PROJECT_ID=your_coinbase_cdp_project_id
NEXT_PUBLIC_BACKEND_URL=https://nira-backend.vercel.app
```

## 🌐 ZetaChain Integration

### Supported Chains
- **Ethereum Mainnet**: Chain ID 1
- **Arbitrum One**: Chain ID 42161
- **Polygon**: Chain ID 137
- **Base**: Chain ID 8453
- **ZetaChain Mainnet**: Chain ID 7000

### Cross-Chain Features
- **Universal Smart Contracts**: Seamless asset bridging
- **Decentralized Oracle Network**: Real-time price feeds
- **Multi-Chain Execution**: Optimized transaction routing
- **Security Audits**: Comprehensive smart contract security

## 🤖 AI Features

### Backend API Integration
The frontend integrates with backend AI services for:
- **Portfolio Optimization**: `/api/optimize-portfolio`
- **AI Chatbot**: `/api/chat`
- **Loan Recommendations**: `/api/recommend-loan`

### Mock Implementation
For development and demo purposes, the app includes mock AI responses that simulate:
- Cross-chain lending advice
- Portfolio optimization suggestions
- Yield farming recommendations
- Risk management insights

## 📊 Buildathon Criteria Alignment

### ZetaChain Cross-Chain Capabilities (35%)
- ✅ Multi-chain USDC deposits
- ✅ Universal Smart Contract integration
- ✅ Cross-chain portfolio management
- ✅ Real-time chain synchronization

### Technical Innovation (20%)
- ✅ AI-powered portfolio optimization
- ✅ Mobile-first responsive design
- ✅ Advanced animations and UX
- ✅ Modular component architecture

### Practical Application (25%)
- ✅ Real-world DeFi use case
- ✅ User-friendly interface
- ✅ Comprehensive documentation
- ✅ Production-ready codebase

### User Experience (20%)
- ✅ Intuitive navigation
- ✅ Accessibility features
- ✅ Performance optimization
- ✅ Cross-platform compatibility

## 🚀 Deployment

### Vercel Deployment
```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

### Google Cloud Deployment
```bash
# Build Docker image
docker build -t nira-vault-frontend .

# Deploy to Google Cloud Run
gcloud run deploy nira-vault-frontend \
  --image gcr.io/PROJECT_ID/nira-vault-frontend \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## 🔒 Security

- **No API Keys in Frontend**: All sensitive operations handled by backend
- **Wallet Security**: Coinbase CDP integration for secure wallet connections
- **Input Validation**: Comprehensive form validation and sanitization
- **HTTPS Only**: All API calls use secure connections

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **ZetaChain Team**: For Universal Smart Contracts and cross-chain infrastructure
- **Google Cloud**: For buildathon support and cloud infrastructure
- **Coinbase**: For CDP wallet integration
- **Next.js Team**: For the amazing React framework

---

**Nira Vault** - Connecting chains for universal lending 🌐⚡
