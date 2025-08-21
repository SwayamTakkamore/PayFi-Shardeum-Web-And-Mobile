const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Shardeum Unstablenet (Smart Contract Testnet) configuration
const SHARDEUM_RPC = 'https://api-unstable.shardeum.org/';
const provider = new ethers.JsonRpcProvider(SHARDEUM_RPC);

// Smart contract configuration (will be updated after deployment)
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS || '';
const CONTRACT_ABI = [
  {
    "inputs": [
      {"internalType": "address", "name": "_user", "type": "address"}
    ],
    "name": "hasSentTips",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "_user", "type": "address"}
    ],
    "name": "hasReceivedTips",
    "outputs": [{"internalType": "bool", "name": "", "type": "bool"}],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "_user", "type": "address"}
    ],
    "name": "getTipsSent",
    "outputs": [
      {
        "components": [
          {"internalType": "address", "name": "from", "type": "address"},
          {"internalType": "address", "name": "to", "type": "address"},
          {"internalType": "uint256", "name": "amount", "type": "uint256"},
          {"internalType": "string", "name": "message", "type": "string"},
          {"internalType": "uint256", "name": "timestamp", "type": "uint256"}
        ],
        "internalType": "struct TipJar.Tip[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "_user", "type": "address"}
    ],
    "name": "getTipsReceived",
    "outputs": [
      {
        "components": [
          {"internalType": "address", "name": "from", "type": "address"},
          {"internalType": "address", "name": "to", "type": "address"},
          {"internalType": "uint256", "name": "amount", "type": "uint256"},
          {"internalType": "string", "name": "message", "type": "string"},
          {"internalType": "uint256", "name": "timestamp", "type": "uint256"}
        ],
        "internalType": "struct TipJar.Tip[]",
        "name": "",
        "type": "tuple[]"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {"internalType": "address", "name": "_user", "type": "address"}
    ],
    "name": "getTipCount",
    "outputs": [
      {"internalType": "uint256", "name": "sent", "type": "uint256"},
      {"internalType": "uint256", "name": "received", "type": "uint256"}
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

// Routes

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// API documentation
app.get('/api', (req, res) => {
  res.json({
    title: 'PayFi Tip Jar API',
    description: 'Verification API for tip transactions on Shardeum Unstablenet',
    version: '1.0.0',
    endpoints: {
      '/api/verify/:address': {
        method: 'GET',
        description: 'Check if an address has sent tips',
        parameters: {
          address: 'Ethereum address to verify'
        },
        returns: {
          address: 'string',
          hasSentTips: 'boolean',
          tipCount: 'number',
          verified: 'boolean'
        }
      },
      '/api/tips/:address': {
        method: 'GET',
        description: 'Get all tips sent and received by an address',
        parameters: {
          address: 'Ethereum address'
        },
        returns: {
          address: 'string',
          sent: 'array',
          received: 'array',
          stats: 'object'
        }
      }
    }
  });
});

// Verify if an address has sent tips
app.get('/api/verify/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    // Validate address
    if (!ethers.isAddress(address)) {
      return res.status(400).json({
        error: 'Invalid Ethereum address',
        address: address,
        verified: false
      });
    }

    // If no contract deployed yet, use transaction history as fallback
    if (!CONTRACT_ADDRESS) {
      // Fallback: Check transaction history
      const balance = await provider.getBalance(address);
      const txCount = await provider.getTransactionCount(address);
      
      return res.json({
        address: address,
        hasSentTips: txCount > 0,
        tipCount: txCount,
        verified: txCount > 0,
        method: 'transaction_count_fallback',
        note: 'Smart contract not deployed yet, using transaction count as proxy'
      });
    }

    // Use smart contract
    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
    
    const hasSentTips = await contract.hasSentTips(address);
    const [sentCount, receivedCount] = await contract.getTipCount(address);
    
    res.json({
      address: address,
      hasSentTips: hasSentTips,
      tipCount: Number(sentCount),
      verified: hasSentTips,
      method: 'smart_contract'
    });
    
  } catch (error) {
    console.error('Error verifying address:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message,
      verified: false
    });
  }
});

// Get detailed tip information for an address
app.get('/api/tips/:address', async (req, res) => {
  try {
    const { address } = req.params;
    
    // Validate address
    if (!ethers.isAddress(address)) {
      return res.status(400).json({
        error: 'Invalid Ethereum address'
      });
    }

    if (!CONTRACT_ADDRESS) {
      return res.json({
        address: address,
        sent: [],
        received: [],
        stats: {
          totalSent: 0,
          totalReceived: 0,
          sentCount: 0,
          receivedCount: 0
        },
        note: 'Smart contract not deployed yet'
      });
    }

    const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
    
    const tipsSent = await contract.getTipsSent(address);
    const tipsReceived = await contract.getTipsReceived(address);
    
    // Format tips data
    const formatTips = (tips) => tips.map(tip => ({
      from: tip.from,
      to: tip.to,
      amount: ethers.formatEther(tip.amount),
      message: tip.message,
      timestamp: Number(tip.timestamp),
      date: new Date(Number(tip.timestamp) * 1000).toISOString()
    }));
    
    const sent = formatTips(tipsSent);
    const received = formatTips(tipsReceived);
    
    const stats = {
      totalSent: sent.reduce((sum, tip) => sum + parseFloat(tip.amount), 0),
      totalReceived: received.reduce((sum, tip) => sum + parseFloat(tip.amount), 0),
      sentCount: sent.length,
      receivedCount: received.length
    };
    
    res.json({
      address: address,
      sent: sent,
      received: received,
      stats: stats
    });
    
  } catch (error) {
    console.error('Error getting tips:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Get network information
app.get('/api/network', async (req, res) => {
  try {
    const network = await provider.getNetwork();
    const blockNumber = await provider.getBlockNumber();
    
    res.json({
      chainId: Number(network.chainId),
      chainName: 'Shardeum Unstablenet',
      blockNumber: blockNumber,
      rpcUrl: SHARDEUM_RPC,
      contractAddress: CONTRACT_ADDRESS || 'Not deployed'
    });
  } catch (error) {
    console.error('Error getting network info:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    availableEndpoints: [
      '/health',
      '/api',
      '/api/verify/:address',
      '/api/tips/:address',
      '/api/network'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`PayFi Tip Jar API server running on port ${PORT}`);
  console.log(`API Documentation: http://localhost:${PORT}/api`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app;
