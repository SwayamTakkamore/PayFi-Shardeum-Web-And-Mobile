const { ethers } = require('ethers');

async function checkAllRPCs() {
  const rpcs = [
    'https://api-testnet.shardeum.org/',
    'https://rpc-testnet.shardeum.org/',
    'https://testnet-rpc.shardeum.org/',
    'https://testnet.shardeum.org/',
    'https://dapps-testnet.shardeum.org/'
  ];

  console.log('Checking all possible Shardeum Testnet RPCs...\n');

  for (const rpc of rpcs) {
    try {
      console.log(`Testing: ${rpc}`);
      const provider = new ethers.JsonRpcProvider(rpc);
      const network = await provider.getNetwork();
      const blockNumber = await provider.getBlockNumber();
      
      console.log(`✅ Chain ID: ${Number(network.chainId)} (0x${Number(network.chainId).toString(16)})`);
      console.log(`✅ Block: ${blockNumber}`);
      console.log(`✅ Status: Working\n`);
    } catch (error) {
      console.log(`❌ Error: ${error.message}\n`);
    }
  }
}

checkAllRPCs();
