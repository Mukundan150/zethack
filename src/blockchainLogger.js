// blockchainLogger.js
// Example: Save gyro experiment to blockchain using ethers.js
// Use dynamic import for ethers to avoid Vite browser import issues

// Replace with your contract ABI and address
const CONTRACT_ABI = [
  {
    "inputs": [
      { "internalType": "uint256", "name": "spinSpeed", "type": "uint256" },
      { "internalType": "uint256", "name": "tiltAngle", "type": "uint256" },
      { "internalType": "uint256", "name": "friction", "type": "uint256" }
    ],
    "name": "logExperiment",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];
const CONTRACT_ADDRESS = "0xYourContractAddressHere";

export async function logExperimentToBlockchain({ spinSpeed, tiltAngle, friction }) {
  const { ethers } = await import('ethers');
  if (!window.ethereum) throw new Error('MetaMask or compatible wallet required');
  const provider = new ethers.providers.Web3Provider(window.ethereum);
  const signer = provider.getSigner();
  const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
  // Call the contract function
  const tx = await contract.logExperiment(
    Math.round(spinSpeed),
    Math.round(tiltAngle),
    Math.round(friction * 100)
  );
  await tx.wait();
  return tx.hash;
}
