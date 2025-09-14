# Decentralized Resume Validation (Minimal Example)

This repository is a compact, runnable example of a decentralized resume validation system using:
- Solidity smart contract (ResumeRegistry)
- Hardhat for local development
- Minimal React frontend using ethers.js to interact with the contract

**What it does**
- Trusted issuers can register themselves on-chain.
- An issuer can store a resume pointer (e.g. IPFS CID or URL) for a subject address.
- Anyone can lookup a subject's resume pointer and the issuer who issued it.

**What's included**
- `contracts/ResumeRegistry.sol` — Solidity contract
- `hardhat/` files — config and deploy script
- `frontend/` — React app that connects to MetaMask and interacts with the contract
- `README.md` — this file

**Quick start (recommended)**
1. Install dependencies for Hardhat (node >=18 recommended):
   ```bash
   cd hardhat
   npm install
   npx hardhat node
   ```
   In a separate terminal (still inside hardhat folder):
   ```bash
   npx hardhat run --network localhost scripts/deploy.js
   ```
   The deploy script prints the contract address.

2. Start frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```
   Open http://localhost:3000 — connect MetaMask to the local Hardhat network, paste the deployed contract address in the frontend.

**Notes**
- This is a minimal example intended for learning and prototyping only.
- For production, add proper access control (OpenZeppelin libraries), input validation, event indexing, off-chain storage (IPFS/Arweave), signature-based issuer authorization, and security audits.

Enjoy! 🚀
