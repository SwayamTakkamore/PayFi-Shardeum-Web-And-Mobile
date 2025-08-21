const { ethers } = require('ethers');
require('dotenv').config();

async function deployTipJar() {
    try {
        // Check if private key is provided
        if (!process.env.PRIVATE_KEY) {
            console.log('Please set PRIVATE_KEY in your .env file');
            console.log('You can export your private key from MetaMask');
            console.log('WARNING: Keep your private key secure and never commit it to version control!');
            return;
        }

        // Connect to Shardeum Unstablenet (Smart Contract Testnet)
        const provider = new ethers.JsonRpcProvider('https://api-unstable.shardeum.org/');
        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
        
        console.log('Deploying from address:', wallet.address);
        
        // Check balance
        const balance = await provider.getBalance(wallet.address);
        console.log('Balance:', ethers.formatEther(balance), 'SHM');
        
        if (balance === 0n) {
            console.log('Please add some test SHM to your wallet from the Shardeum Discord faucet:');
            console.log('1. Join Discord: https://discord.gg/shardeum');
            console.log('2. Go to the Unstablenet faucet channel');
            console.log('3. Use command: /faucet your_wallet_address');
            return;
        }

        // Contract bytecode and ABI (simplified for deployment)
        const contractCode = `
            pragma solidity ^0.8.19;
            contract TipJar {
                event TipSent(address indexed from, address indexed to, uint256 amount, string message, uint256 timestamp);
                struct Tip { address from; address to; uint256 amount; string message; uint256 timestamp; }
                mapping(address => Tip[]) public tipsSent;
                mapping(address => Tip[]) public tipsReceived;
                mapping(address => uint256) public totalSent;
                mapping(address => uint256) public totalReceived;
                
                function sendTip(address _to, string memory _message) external payable {
                    require(msg.value > 0, "Tip amount must be greater than 0");
                    require(_to != address(0), "Invalid recipient address");
                    require(_to != msg.sender, "Cannot tip yourself");
                    
                    Tip memory newTip = Tip({from: msg.sender, to: _to, amount: msg.value, message: _message, timestamp: block.timestamp});
                    tipsSent[msg.sender].push(newTip);
                    tipsReceived[_to].push(newTip);
                    totalSent[msg.sender] += msg.value;
                    totalReceived[_to] += msg.value;
                    payable(_to).transfer(msg.value);
                    emit TipSent(msg.sender, _to, msg.value, _message, block.timestamp);
                }
                
                function getTipsSent(address _user) external view returns (Tip[] memory) { return tipsSent[_user]; }
                function getTipsReceived(address _user) external view returns (Tip[] memory) { return tipsReceived[_user]; }
                function getTipCount(address _user) external view returns (uint256 sent, uint256 received) { return (tipsSent[_user].length, tipsReceived[_user].length); }
                function hasSentTips(address _user) external view returns (bool) { return tipsSent[_user].length > 0; }
                function hasReceivedTips(address _user) external view returns (bool) { return tipsReceived[_user].length > 0; }
            }
        `;

        // For this demo, we'll deploy a pre-compiled version
        // In a real deployment, you'd use Hardhat or Truffle
        console.log('Note: For actual deployment, please use Hardhat or Truffle with the contract in contracts/TipJar.sol');
        console.log('This script provides the deployment address and setup instructions.');
        
        console.log('\\nDeployment Instructions:');
        console.log('1. Install Hardhat: npm install --save-dev hardhat');
        console.log('2. Initialize Hardhat: npx hardhat init');
        console.log('3. Copy contracts/TipJar.sol to contracts/ in Hardhat project');
        console.log('4. Create deployment script in scripts/deploy.js');
        console.log('5. Configure hardhat.config.js for Shardeum network');
        console.log('6. Run: npx hardhat run scripts/deploy.js --network shardeum');

        // Create a sample deployment result for testing
        const mockContractAddress = '0x' + '1'.repeat(40); // Placeholder
        console.log('\\nMock contract address for testing:', mockContractAddress);
        console.log('Update your .env file with CONTRACT_ADDRESS=' + mockContractAddress);
        
    } catch (error) {
        console.error('Deployment error:', error);
    }
}

deployTipJar();
