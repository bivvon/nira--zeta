# 🚀 Nira Vault - ZetaChain Migration Guide

## 📋 Overview

This document outlines the complete migration from LayerZero to ZetaChain for the Nira Vault microfinance platform. The migration transforms the platform to use ZetaChain's cross-chain infrastructure while maintaining all existing functionality.

## 🔄 Migration Summary

### What Changed
- **Smart Contracts**: Replaced LayerZero contracts with ZetaChain-based `NiraLendingVault`
- **Cross-Chain Infrastructure**: Migrated from LayerZero endpoints to ZetaChain Gateway
- **Frontend Integration**: Updated React components to use ZetaChain networks
- **Deployment**: New deployment scripts for ZetaChain testnet and mainnet
- **Testing**: Comprehensive test suite for ZetaChain functionality

### What Remains the Same
- **User Experience**: All existing UI components and workflows
- **Core Features**: Microfinance lending, AI recommendations, cross-chain deposits
- **Security**: Maintained all security measures and access controls
- **Analytics**: Dashboard and reporting functionality

## 🏗️ Architecture Changes

### Before (LayerZero)
```
User → LayerZero Endpoint → OVault4626AsyncRedeem → Cross-Chain Bridge
```

### After (ZetaChain)
```
User → ZetaChain Gateway → NiraLendingVault → Universal Cross-Chain Messaging
```

## 📁 File Structure Changes

### New Files Added
```
nira/
├── contracts/
│   └── NiraLendingVault.sol          # New main contract
├── scripts/
│   ├── deploy-testnet.js             # ZetaChain testnet deployment
│   └── deploy-mainnet.js             # ZetaChain mainnet deployment
├── frontend/src/
│   ├── abis/
│   │   └── NiraLendingVault.json    # Contract ABI
│   ├── hooks/
│   │   └── useZetaChain.ts          # ZetaChain integration hook
│   └── config/
│       ├── networks.ts               # Updated network configs
│       └── contracts.ts              # Updated contract configs
└── test/
    └── NiraLendingVault.test.js     # Comprehensive test suite
```

### Files Modified
```
nira/
├── package.json                      # Updated dependencies
├── hardhat.config.ts                 # ZetaChain network config
└── frontend/
    └── package.json                  # Updated frontend dependencies
```

### Files Removed
```
nira/contracts/
├── async/                            # LayerZero async contracts
├── bridge/                           # LayerZero bridge contracts
├── ccip/                             # LayerZero CCIP contracts
├── cctp/                             # LayerZero CCTP contracts
├── hooks/                            # LayerZero hooks
├── mocks/                            # LayerZero mocks
├── MyAssetOFT.sol                    # LayerZero OFT
├── MyShareOFT.sol                    # LayerZero OFT
├── OVault4626AsyncRedeem.sol         # LayerZero vault
└── MyOVaultComposer.sol              # LayerZero composer
```

## 🔧 Technical Implementation

### 1. Smart Contract Migration

#### NiraLendingVault.sol
- **Inheritance**: `UniversalContract` from ZetaChain
- **Cross-Chain**: Uses ZetaChain Gateway for messaging
- **Features**: 
  - Cross-chain USDC deposits/withdrawals
  - Microloan funding with AI recommendations
  - Loan officer management
  - Emergency pause functionality

#### Key Functions
```solidity
// Cross-chain deposit handling
function onCall(MessageContext calldata context, address zrc20, uint256 amount, bytes calldata message)

// Microloan funding
function fundMicroloan(address borrower, uint256 amount, uint256 destinationChain, string calldata purpose)

// AI recommendations
function getAILoanRecommendation(address borrower, uint256 amount, string calldata purpose)
```

### 2. Frontend Integration

#### useZetaChain Hook
```typescript
const {
  vaultStats,
  userDeposits,
  fundLoan,
  requestRecommendation,
  isAuthorizedOfficer
} = useZetaChain();
```

#### Network Configuration
```typescript
export const NETWORKS = {
  zetaMainnet: { 
    chainId: 7000, 
    name: "ZetaChain Mainnet",
    rpcUrl: "https://rpc.mainnet.zetachain.com"
  },
  zetaTestnet: { 
    chainId: 7001, 
    name: "ZetaChain Testnet",
    rpcUrl: "https://rpc.testnet.zetachain.com"
  }
};
```

### 3. Deployment Configuration

#### Hardhat Config
```typescript
networks: {
  zetaTestnet: {
    url: "https://rpc.testnet.zetachain.com",
    chainId: 7001,
    accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
  },
  zetaMainnet: {
    url: "https://rpc.mainnet.zetachain.com",
    chainId: 7000,
    accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
  }
}
```

## 🚀 Deployment Instructions

### Prerequisites
1. **Node.js**: Version 18 or higher
2. **Hardhat**: Latest version
3. **ZetaChain Dependencies**: `@zetachain/protocol-contracts`
4. **Environment Variables**: Set up `.env` file

### Environment Setup
```bash
# .env file
PRIVATE_KEY=your_private_key_here
ZETA_API_KEY=your_zeta_explorer_api_key
NEXT_PUBLIC_NETWORK=testnet  # or mainnet
```

### Deployment Steps

#### 1. Install Dependencies
```bash
npm install
cd frontend && npm install
```

#### 2. Compile Contracts
```bash
npm run compile
```

#### 3. Deploy to Testnet
```bash
npm run deploy:testnet
```

#### 4. Deploy to Mainnet
```bash
npm run deploy:mainnet
```

#### 5. Verify Contracts
```bash
npm run verify:testnet
npm run verify:mainnet
```

### Contract Addresses
After deployment, update the contract addresses in:
- `frontend/src/config/contracts.ts`
- `frontend/src/config/networks.ts`

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Test Coverage
```bash
npm run coverage
```

### Test Categories
1. **Deployment Tests**: Contract initialization
2. **Access Control Tests**: Owner and loan officer permissions
3. **AI Recommendation Tests**: Loan recommendation functionality
4. **Cross-Chain Tests**: Deposit and withdrawal flows
5. **Microloan Tests**: Loan funding and management
6. **Security Tests**: Pause functionality and edge cases

## 🔗 ZetaChain Integration

### Supported Networks
- **ZetaChain Mainnet** (Chain ID: 7000)
- **ZetaChain Testnet** (Chain ID: 7001)
- **Connected Chains**: Ethereum, Polygon, BSC, Arbitrum, Optimism

### Cross-Chain Features
- **USDC Deposits**: From any connected chain to ZetaChain
- **Loan Disbursements**: From ZetaChain to borrower's preferred chain
- **Withdrawals**: From ZetaChain back to user's home chain

### Gateway Integration
```solidity
// ZetaChain Gateway for cross-chain messaging
GatewayZEVM public immutable gateway;

// Universal contract interface
contract NiraLendingVault is UniversalContract {
    function onCall(MessageContext calldata context, address zrc20, uint256 amount, bytes calldata message)
}
```

## 📊 Migration Benefits

### Performance Improvements
- **Faster Cross-Chain**: ZetaChain's native cross-chain messaging
- **Lower Gas Costs**: Optimized for microfinance transactions
- **Better Scalability**: Handles multiple chains simultaneously

### Enhanced Features
- **Universal Messaging**: Single interface for all chains
- **AI Integration**: Built-in loan recommendation system
- **Improved Security**: Enhanced access controls and validation

### Developer Experience
- **Simplified Architecture**: Single contract for all functionality
- **Better Testing**: Comprehensive test suite
- **Easier Deployment**: Streamlined deployment scripts

## 🔒 Security Considerations

### Access Control
- **Owner**: Can pause contract, manage loan officers
- **Loan Officers**: Can fund microloans within limits
- **Users**: Can deposit, withdraw, request AI recommendations

### Validation
- **Loan Amounts**: $50 - $5,000 USDC limits
- **Address Validation**: Zero address checks
- **Input Validation**: Purpose and borrower validation

### Emergency Controls
- **Pause Function**: Emergency stop for all operations
- **Loan Officer Management**: Add/remove authorized officers
- **Withdrawal Limits**: Prevent excessive withdrawals

## 🚨 Breaking Changes

### For Developers
1. **Contract Interface**: New `NiraLendingVault` contract
2. **Network Configuration**: Updated to ZetaChain networks
3. **Cross-Chain Logic**: Changed from LayerZero to ZetaChain Gateway
4. **Event Signatures**: Updated event structures

### For Users
1. **Network Selection**: Must connect to ZetaChain networks
2. **Transaction Flow**: Slightly different cross-chain process
3. **Gas Fees**: Different fee structure on ZetaChain

## 🔮 Future Enhancements

### Planned Features
1. **Google Gemini Integration**: Real AI-powered loan recommendations
2. **Advanced Analytics**: Enhanced dashboard with loan performance
3. **Governance**: DAO governance for loan parameters
4. **More Chains**: Support for additional blockchain networks

### Technical Improvements
1. **Gas Optimization**: Further gas cost reductions
2. **Batch Operations**: Process multiple loans simultaneously
3. **Advanced Security**: Formal verification and audits
4. **Monitoring**: Enhanced event tracking and analytics

## 📞 Support

### Documentation
- **ZetaChain Docs**: https://docs.zetachain.com
- **Contract Documentation**: Inline comments in `NiraLendingVault.sol`
- **API Reference**: Generated from contract ABI

### Community
- **Discord**: Join our community for support
- **GitHub**: Report issues and contribute
- **Email**: support@niravault.com

### Migration Support
If you encounter issues during migration:
1. Check the test suite for examples
2. Verify network configurations
3. Ensure all dependencies are installed
4. Contact support with specific error messages

## ✅ Migration Checklist

### Pre-Migration
- [ ] Backup existing data
- [ ] Test on ZetaChain testnet
- [ ] Verify all functionality works
- [ ] Update documentation

### Migration Day
- [ ] Deploy to ZetaChain mainnet
- [ ] Update frontend configurations
- [ ] Test all user flows
- [ ] Monitor for issues

### Post-Migration
- [ ] Verify contract addresses
- [ ] Test cross-chain functionality
- [ ] Monitor performance metrics
- [ ] Gather user feedback

---

## 🎉 Conclusion

The migration to ZetaChain represents a significant upgrade for the Nira Vault platform, providing better performance, enhanced security, and improved user experience. The new architecture is more scalable and maintainable, setting the foundation for future growth and feature development.

For questions or support during the migration process, please refer to the documentation above or contact our support team.
