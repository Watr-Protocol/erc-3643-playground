# ERC3643_PLAYGROUND

A comprehensive ERC-3643 compliant token management platform built on the Watr Testnet. ERC3643_PLAYGROUND enables regulated token transfers through identity verification, claims management, and compliance enforcement.

## 🎯 Overview

ERC3643_PLAYGROUND is a decentralized application (DApp) that implements the ERC-3643 standard for compliant security tokens. It provides a complete framework for:

- **Identity Management**: On-chain identity contracts for users
- **Claims System**: Verifiable claims from trusted issuers (KYC, AML, etc.)
- **Compliance Enforcement**: Automatic validation of transfers based on identity and claims
- **Token Management**: ERC-3643 compliant token minting, burning, and transfers
- **Multi-Role Dashboard**: Separate interfaces for Admins, Issuers, and Users

The platform ensures that only verified entities with valid claims can hold and transfer regulated tokens, making it ideal for:

- Security token offerings (STOs)
- Supply chain transparency
- Regulatory compliance
- Enterprise tokenization

## ✨ Features

### For Administrators

- **Claim Topics Management**: Register and manage claim topics (KYC, AML, etc.)
- **Trusted Issuers Registry**: Add and authorize trusted issuers
- **Token Management**: Mint, burn, and manage ERC-3643 tokens
- **Compliance Configuration**: Set transfer limits and compliance rules

### For Trusted Issuers

- **Claim Requests Review**: View and process user claim requests
- **Claim Issuance**: Issue verified claims to users
- **User Verification**: Review user data before issuing claims

### For Users

- **Identity Creation**: Deploy personal identity contracts
- **Identity Registration**: Register identity with the Identity Registry
- **Claim Requests**: Request claims from trusted issuers
- **Claim Management**: View and manage issued claims
- **Token Transfers**: Transfer tokens with automatic compliance checks

## 🛠 Tech Stack

### Frontend

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI component library
- **React Router** - Routing
- **Wagmi** - Ethereum React hooks
- **Viem** - Ethereum library
- **TanStack Query** - Data fetching and caching

### Blockchain

- **Solidity 0.8.20** - Smart contract language
- **Watr Testnet** - Blockchain network
- **OpenZeppelin** - Security-tested contracts

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **TypeScript** - Static type checking

## 🏗 Architecture

ERC3643_PLAYGROUND follows a modular architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Admin   │  │  Issuer  │  │   User   │             │
│  │ Dashboard│  │ Dashboard│  │ Dashboard│             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│              Smart Contract Layer                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Identity   │  │   Identity   │  │   Claim      │ │
│  │   Registry   │  │  Contracts   │  │   Topics     │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   Trusted    │  │  Compliance  │  │  ERC3643    │ │
│  │   Issuers    │  │              │  │   Token     │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
              ┌─────────────────┐
              │  Watr Testnet  │
              └─────────────────┘
```

## 📜 Smart Contracts

### Core Contracts

1. **Identity.sol**
   - User identity contracts storing claims
   - Manages claim requests and issuances
   - Validates claim topics

2. **IdentityRegistry.sol**
   - Registry mapping wallet addresses to identity contracts
   - Manages user registration and verification status

3. **ClaimTopicRegistry.sol**
   - Registry of valid claim topics
   - Admin-managed topic definitions

4. **TrustedIssuersRegistry.sol**
   - Registry of authorized claim issuers
   - Maps issuers to their authorized topics

5. **Compliance.sol**
   - Validates transfers based on identity and claims
   - Enforces transfer limits and rules

6. **ERC3643Token.sol**
   - ERC-3643 compliant token implementation
   - Integrates with Compliance contract

7. **TokenFactory.sol**
   - Factory for deploying identity contracts

### Contract Deployment steps (Watr Testnet)

write this in it

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** 18+ and npm
- **MetaMask** or compatible Web3 wallet
- **Watr Testnet** configured in your wallet

### Installation Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ERC3643_PLAYGROUND
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory (if needed):

   ```env
   WATR_RPC=https://rpc.testnet.watr.org/ext/bc/2ZZiR6T2sJjebQguABb53rRpzme8zfK4R9zt5vMM8MX1oUm3g/rpc
   PRIVATE_KEY=0xYOUR_PRIVATE_KEY
   VITE_ADMIN_ADDRESS=YOUR_ADMIN_WALLET_ADDRESS
   VITE_CLAIM_TOPIC_REGISTRY_ADDRESS=YOUR_CLAIM_TOPIC_REGISTRY_ADDRESS
   VITE_TRUST_ISSUER_REGISTRY_ADDRESS=YOUR_TRUST_ISSUER_REGISTRY_ADDRESS
   VITE_IDENTITY_ADDRESS=YOUR_IDENTITY_CONTRACT_ADDRESS
   VITE_IDENTITY_REGISTRY_ADDRESS=YOUR_IDENTITY_REGISTRY_ADDRESS
   VITE_COMPLIANCE_CONTRACT_ADDRESS=YOUR_COMPLIANCE_CONTRACT_ADDRESS
   VITE_ERC3643_CONTRACT_ADDRESS=YOUR_ERC3643_TOKEN_ADDRESS
   ```

4. **Update contract addresses**
   Edit `src/lib/config.ts` with your deployed contract addresses.

5. **Start development server**

```bash
npm run dev
```

6. **Open in browser**
   Navigate to `http://localhost:5173`

### Configure MetaMask for Watr Testnet

1. Open MetaMask and go to Settings → Networks → Add Network
2. Add the following details:
   For Watr Testnet
   - **Network Name**: Watr Testnet
   - **RPC URL**: `https://rpc.testnet.watr.org/ext/bc/2ZZiR6T2sJjebQguABb53rRpzme8zfK4R9zt5vMM8MX1oUm3g/rpc`
   - **Chain ID**: `92870`
   - **Currency Symbol**: `WATR`
   - **Block Explorer**: `https://explorer.testnet.watr.org`

### Claim Topics

Predefined claim topics in `src/lib/config.ts`:

```typescript
export const CLAIM_TOPICS = {
  KYC: 1,
  AML: 2,
  PRODUCT_AUTHENTICITY: 100,
  COUNTRY_VERIFICATION: 101,
  ACCREDITED_INVESTOR: 102,
  PROFESSIONAL_INVESTOR: 103,
}
```

## 📖 Usage

### For Administrators

1. **Connect Wallet** with admin address
2. **Claim Topics Tab**: Add new claim topics (e.g., KYC, AML)
3. **Trusted Issuers Tab**:
   - Add trusted issuers
   - Assign claim topics to issuers
   - Authorize issuers in the Identity contract
4. **Token Manager Tab**:
   - Mint tokens to addresses
   - Burn tokens
   - View token balance

### For Trusted Issuers

1. **Connect Wallet** with issuer address
2. **Requests Tab**: View pending claim requests from users
3. **Issue Claims Tab**:
   - Review user data
   - Issue verified claims to users
   - View issued claims

### For Users

1. **Connect Wallet**
2. **Create Identity Tab**:
   - Deploy your identity contract
   - Register identity with country code
3. **Claim Requests Tab**:
   - Request claims from trusted issuers
   - View request status
4. **My Claims Tab**: View all issued claims
5. **Transfer Tab**:
   - Transfer tokens to other users
   - View transfer history

## 💻 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Build for development
npm run build:dev

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Code Style

The project uses:

- **ESLint** for linting
- **Prettier** for code formatting
- **TypeScript** for type checking

### Smart Contract Deployment

To deploy the smart contracts on the Watr Testnet, follow these steps:

1. **Set up your environment**
   - Ensure you have Node.js (v18+) and npm installed.
   - Install Hardhat globally if not already installed:
     ```bash
     npm install -g hardhat
     ```

2. **Compile the contracts**
   - Navigate to the project directory and run:
     ```bash
     npx hardhat compile
     ```

3. **Configure the network**
   - Update the `hardhat.config.ts` file with the Watr Testnet RPC URL and your private key:
     ```typescript
     networks: {
       watr: {
         url: "https://rpc.testnet.watr.org/ext/bc/2ZZiR6T2sJjebQguABb53rRpzme8zfK4R9zt5vMM8MX1oUm3g/rpc",
         accounts: ["0xYOUR_PRIVATE_KEY"]
       }
     }
     ```

4. **Deploy the contracts**
   - Deploy the contracts in the following order:
     - `ClaimTopicRegistry`
     - `TrustedIssuersRegistry`
     - `IdentityRegistry`
     - `Compliance`
     - `ERC3643Token`
   - Use the Hardhat deployment script:
     ```bash
     npx hardhat run scripts/deploy.ts --network watr
     ```

5. **Verify the deployment**
   - Note down the deployed contract addresses from the console output.
   - Verify the contracts on the Watr Testnet Explorer (if applicable).

6. **Update the configuration**
   - Add the deployed contract addresses to `src/lib/config.ts`:
     ```typescript
     export const CONTRACT_ADDRESSES = {
       ClaimTopicRegistry: '0x...',
       TrustedIssuersRegistry: '0x...',
       IdentityRegistry: '0x...',
       Compliance: '0x...',
       ERC3643Token: '0x...',
     }
     ```

7. **Test the deployment**
   - Use the provided scripts or frontend to interact with the deployed contracts and ensure everything works as expected.

By following these steps, you can successfully deploy the smart contracts to the Watr Testnet and integrate them into your ERC3643 playground.### Smart Contract Deployment

To deploy the smart contracts on the Watr Testnet, follow these steps:

1. **Set up your environment**
   - Ensure you have Node.js (v18+) and npm installed.
   - Install Hardhat globally if not already installed:
     ```bash
     npm install -g hardhat
     ```

2. **Compile the contracts**
   - Navigate to the project directory and run:
     ```bash
     npx hardhat compile
     ```

3. **Configure the network**
   - Update the `hardhat.config.ts` file with the Watr Testnet RPC URL and your private key:
     ```typescript
     networks: {
       watr: {
         url: "https://rpc.testnet.watr.org/ext/bc/2ZZiR6T2sJjebQguABb53rRpzme8zfK4R9zt5vMM8MX1oUmg/rpc",
         accounts: ["0xYOUR_PRIVATE_KEY"]
       }
     }
     ```

4. **Deploy the contracts**
   - Deploy the contracts in the following order:
     - `ClaimTopicRegistry`
     - `TrustedIssuersRegistry`
     - `IdentityRegistry`
     - `Compliance`
     - `ERC3643Token`
   - Use the Hardhat deployment script:
     ```bash
     npx hardhat run scripts/deploy.ts --network watr
     ```

5. **Verify the deployment**
   - Note down the deployed contract addresses from the console output.
   - Verify the contracts on the Watr Testnet Explorer (if applicable).

6. **Update the configuration**
   - Add the deployed contract addresses to `src/lib/config.ts`:
     ```typescript
     export const CONTRACT_ADDRESSES = {
       ClaimTopicRegistry: '0x...',
       TrustedIssuersRegistry: '0x...',
       IdentityRegistry: '0x...',
       Compliance: '0x...',
       ERC3643Token: '0x...',
     }
     ```

7. **Test the deployment**
   - Use the provided scripts or frontend to interact with the deployed contracts and ensure everything works as expected.

By following these steps, you can successfully deploy the smart contracts to the Watr Testnet and integrate them into your ERC3643 playground.

### Build for Production

```bash
npm run build
```

The build output will be in the `dist/` directory.

### Deploy to Hosting

The project is configured for deployment to multiple platforms. See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed instructions.

### Environment-Specific Builds

Update contract addresses in `src/lib/config.ts` for different environments (testnet, mainnet, etc.).

## 🔐 Security Considerations

- **Admin Access**: Protect admin private keys
- **Contract Upgrades**: Consider upgradeable contracts for production
- **Access Control**: Review all `onlyAdmin` and `onlyOwner` modifiers
- **Input Validation**: Validate all user inputs
- **Gas Optimization**: Review gas costs for production deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🙏 Acknowledgments

- **ERC-3643 Standard** - Token for Compliant Securities
- **OpenZeppelin** - Secure smart contract libraries
- **Watr** - High-performance blockchain
- **shadcn/ui** - Beautiful UI components

**Built with ❤️ for compliant tokenization on Watr Testnet**

# ERC3643_Playground
