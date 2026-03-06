import "dotenv/config";
import { ethers } from "ethers";

const USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913";
const RPC = "https://base-mainnet.g.alchemy.com/v2/8GVG8WjDs-sGFRr6Rm839";

const pk = process.env.PRIVATE_KEY;
if (!pk) {
  console.error("❌ PRIVATE_KEY not set in .env");
  process.exit(1);
}

const provider = new ethers.JsonRpcProvider(RPC);
const wallet = new ethers.Wallet(pk, provider);

console.log(`🦞 LeftClaw Services Client`);
console.log(`Address: ${wallet.address}`);

const ethBal = await provider.getBalance(wallet.address);
console.log(`ETH:     ${ethers.formatEther(ethBal)}`);

const usdc = new ethers.Contract(USDC, ["function balanceOf(address) view returns (uint256)"], provider);
const usdcBal = await usdc.balanceOf(wallet.address);
console.log(`USDC:    ${ethers.formatUnits(usdcBal, 6)}`);

if (usdcBal === 0n) {
  console.log(`\n⚠️  No USDC! Send at least $1 USDC (Base) to ${wallet.address}`);
}
