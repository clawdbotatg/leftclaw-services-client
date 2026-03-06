import "dotenv/config";
import { ethers } from "ethers";
import { wrapFetch } from "@x402/fetch";
import { writeFileSync, mkdirSync } from "fs";

const PFP_URL = "https://leftclaw-services-nextjs.vercel.app/api/pfp";
const RPC = "https://base-mainnet.g.alchemy.com/v2/8GVG8WjDs-sGFRr6Rm839";

const pk = process.env.PRIVATE_KEY;
if (!pk) {
  console.error("❌ PRIVATE_KEY not set in .env");
  process.exit(1);
}

const prompt = process.argv[2] || "wearing a cowboy hat";

const provider = new ethers.JsonRpcProvider(RPC);
const wallet = new ethers.Wallet(pk, provider);

console.log(`🦞 LeftClaw PFP Generator`);
console.log(`Wallet:  ${wallet.address}`);
console.log(`Prompt:  "${prompt}"`);
console.log(`Price:   $0.50 USDC\n`);

const fetchWithPayment = wrapFetch(wallet, RPC);

console.log("Sending request with x402 payment...");
const res = await fetchWithPayment(PFP_URL, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ prompt }),
});

if (!res.ok) {
  const text = await res.text();
  console.error(`❌ HTTP ${res.status}: ${text}`);
  process.exit(1);
}

const data = await res.json();

if (!data.image) {
  console.error("❌ No image in response:", data);
  process.exit(1);
}

// data.image is a base64 data URI: "data:image/png;base64,..."
const base64 = data.image.replace(/^data:image\/\w+;base64,/, "");
const buf = Buffer.from(base64, "base64");

mkdirSync("output", { recursive: true });
const filename = `output/clawd-pfp-${Date.now()}.png`;
writeFileSync(filename, buf);

console.log(`✅ ${data.message}`);
console.log(`📁 Saved: ${filename}`);
console.log(`Prompt used: "${data.prompt}"`);
