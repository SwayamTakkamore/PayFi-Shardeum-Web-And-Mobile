# PayFi Tip Jar - Shardeum DApp

A simple and elegant PayFi (Payment Finance) decentralized application built for Shardeum Unstablenet that enables users to send tips with verifiable on-chain interactions.

## 🌟 Features

- **Easy Tip Sending**: Send SHM tips to any wallet address with optional messages
- **Wallet Integration**: Seamless MetaMask integration with Shardeum network support
- **Verification API**: Public API endpoints to verify tip transactions
- **Real-time Updates**: Live transaction status and confirmations
- **Mobile Responsive**: Works perfectly on desktop and mobile devices
- **Low-cost Transactions**: Built for Shardeum's low-fee environment

## 🏗️ Architecture

### Frontend (Next.js + React + TypeScript)
- Modern React with TypeScript for type safety
- Tailwind CSS for responsive design
- Ethers.js for blockchain interactions
- MetaMask wallet connection

### Backend (Express.js API)
- RESTful API for transaction verification
- Shardeum network integration
- Smart contract interaction endpoints

### Smart Contract (Solidity)
- Simple and secure tip jar contract
- Event logging for transaction tracking
- Gas-optimized functions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- MetaMask browser extension
- Test SHM tokens from [Shardeum Discord Faucet](https://discord.gg/shardeum)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd payfi-tip-jar
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Start the API server** (in another terminal)
   ```bash
   npm run server
   ```

6. **Open the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:3001/api

## 🔧 Configuration

### Shardeum Network Settings
- **Network Name**: Shardeum Unstablenet
- **RPC URL**: https://api-unstable.shardeum.org/
- **Chain ID**: 8080 (0x1F90)
- **Currency Symbol**: SHM
- **Block Explorer**: https://explorer-unstable.shardeum.org/

### MetaMask Setup
1. Open MetaMask and click "Add Network"
2. Select "Add Network Manually"
3. Enter the Shardeum network details above
4. Get test SHM from the faucet

## 📡 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Endpoints

#### GET `/api/verify/{address}`
Verify if a wallet address has sent tips.

**Parameters:**
- `address` (string): Ethereum wallet address to verify

**Response:**
```json
{
  "address": "0x...",
  "hasSentTips": true,
  "transactionCount": 5,
  "verified": true,
  "timestamp": "2025-01-19T..."
}
```

#### GET `/api/tips/{address}`
Get detailed tip history for an address.

**Parameters:**
- `address` (string): Ethereum wallet address

**Response:**
```json
{
  "address": "0x...",
  "sent": [...],
  "received": [...],
  "stats": {
    "totalSent": 0.5,
    "totalReceived": 0.3,
    "sentCount": 2,
    "receivedCount": 1
  }
}
```

#### GET `/api/network`
Get current network information.

**Response:**
```json
{
  "chainId": 8083,
  "chainName": "Shardeum Unstablenet",
  "blockNumber": 12345,
  "rpcUrl": "https://dapps.shardeum.org/"
}
```

## 🔐 Smart Contract

### Contract Address
```
[To be deployed - see deployment instructions]
```

### Key Functions
- `sendTip(address to, string message)`: Send a tip with message
- `getTipsSent(address user)`: Get tips sent by user
- `getTipsReceived(address user)`: Get tips received by user
- `hasSentTips(address user)`: Check if user has sent tips

### Events
- `TipSent(from, to, amount, message, timestamp)`: Emitted on successful tip

## 🏃‍♂️ Deployment

### 1. Smart Contract Deployment

```bash
# Install Hardhat for contract deployment
npm install --save-dev hardhat

# Initialize Hardhat project
npx hardhat init

# Configure hardhat.config.js for Shardeum
# Copy contract from contracts/TipJar.sol
# Deploy to Shardeum Unstablenet
npx hardhat run scripts/deploy.js --network shardeum
```

### 2. Frontend Deployment

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Netlify
```bash
# Build the project
npm run build

# Deploy to Netlify
# Upload 'out' folder to Netlify
```

### 3. API Deployment

#### Railway
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically

#### Heroku
```bash
# Install Heroku CLI
# Login and create app
heroku create payfi-tip-jar-api

# Set environment variables
heroku config:set CONTRACT_ADDRESS=0x...

# Deploy
git push heroku main
```

## 🧪 Testing

### Frontend Testing
```bash
npm run lint
npm run build
npm run start
```

### API Testing
```bash
# Test health endpoint
curl http://localhost:3001/health

# Test verification endpoint
curl http://localhost:3001/api/verify/0x1234567890123456789012345678901234567890
```

### Smart Contract Testing
```bash
# Using Hardhat
npx hardhat test

# Using Remix IDE
# Copy contract to Remix
# Compile and deploy on testnet
```

## 🎯 Usage Examples

### 1. Send a Tip
1. Connect your MetaMask wallet
2. Enter recipient address (0x...)
3. Specify tip amount (e.g., 0.001 SHM)
4. Add optional message
5. Click "Send Tip" and confirm transaction

### 2. Verify Tips via API
```bash
# Check if address has sent tips
curl https://your-api-domain.com/api/verify/0xYourAddress

# Get tip history
curl https://your-api-domain.com/api/tips/0xYourAddress
```

### 3. Integration Example
```javascript
// Check if user has sent tips
const response = await fetch(`/api/verify/${walletAddress}`);
const data = await response.json();

if (data.verified) {
  console.log('User has sent tips!');
}
```

## 🛠️ Development

### Project Structure
```
├── src/
│   ├── app/           # Next.js App Router
│   ├── components/    # React components
│   └── api/          # API routes
├── backend/          # Express.js API server
├── contracts/        # Solidity smart contracts
├── scripts/         # Deployment scripts
└── public/          # Static assets
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run server` - Start API server

## 🔒 Security Considerations

- Never commit private keys to version control
- Use environment variables for sensitive configuration
- Validate all user inputs on both frontend and backend
- Implement rate limiting for API endpoints
- Regular security audits of smart contracts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: Check this README and inline code comments
- **Issues**: Create an issue on GitHub
- **Shardeum Discord**: Join the community for network support
- **Faucet**: Get test SHM at https://discord.gg/shardeum (use `/faucet your_address` in the Unstablenet faucet channel)

## 🎥 Demo Video

[Create a 2-3 minute demo video showcasing:]
1. Wallet connection to Shardeum
2. Sending a tip transaction
3. Transaction confirmation on explorer
4. API verification of the transaction

## 🚧 Roadmap

- [ ] Enhanced UI/UX with animations
- [ ] Tip leaderboards and statistics
- [ ] Multiple token support
- [ ] Social features (profiles, follows)
- [ ] Mobile app development
- [ ] Advanced analytics dashboard

---

**Built with ❤️ for the Shardeum ecosystem**
