# leftclaw-services-client

Test client for [LeftClaw Services](https://leftclaw-services-nextjs.vercel.app) x402 payment endpoints.

## Setup

```bash
npm install
cp .env.example .env
# Edit .env — generate a fresh key:
node -e "console.log('0x' + require('crypto').randomBytes(32).toString('hex'))"
```

Fund the wallet with USDC on Base (at least $1 for testing).

## Scripts

### Check wallet
```bash
npm run wallet
```
Shows address, ETH balance, and USDC balance.

### Generate PFP ($0.50)
```bash
npm run pfp "wearing a viking helmet"
npm run pfp "as a pirate captain"
npm run pfp  # defaults to "wearing a cowboy hat"
```
Pays $0.50 USDC via x402, generates a custom CLAWD PFP, saves to `output/`.
