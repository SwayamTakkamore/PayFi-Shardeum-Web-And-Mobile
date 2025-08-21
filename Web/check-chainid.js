const { ethers } = require('ethers');

async function checkChainId() {
  try {
    console.log('Checking Shardeum Testnet Chain ID...');
    const provider = new ethers.JsonRpcProvider('https://api-testnet.shardeum.org/');
    const network = await provider.getNetwork();
    console.log('Actual Chain ID:', Number(network.chainId));
    console.log('Hex format:', '0x' + Number(network.chainId).toString(16));
    
    console.log('\nAlso checking Unstablenet...');
    const provider2 = new ethers.JsonRpcProvider('https://api-unstable.shardeum.org/');
    const network2 = await provider2.getNetwork();
    console.log('Unstablenet Chain ID:', Number(network2.chainId));
    console.log('Hex format:', '0x' + Number(network2.chainId).toString(16));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkChainId();
