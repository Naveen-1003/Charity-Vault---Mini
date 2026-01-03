```markdown
# 🛡️ Transparent Charity Vault

**A Decentralized Crowdfunding Platform built on Ethereum.**
*Trust Code, Not Middlemen.*

![Project Status](https://img.shields.io/badge/Status-Live-brightgreen)
![Network](https://img.shields.io/badge/Network-Sepolia_Testnet-blue)
![Stack](https://img.shields.io/badge/Tech-Solidity_%7C_React_%7C_Ethers.js-orange)

## 🌟 Overview
**Charity Vault** is a full-stack decentralized application (dApp) designed to bring transparency to charitable donations. Unlike traditional crowdfunding where funds go into a black box, this platform uses a smart contract as an immutable escrow vault.

**The Core Rule:** Donated funds are locked on-chain. The project manager can **only** withdraw funds if the community has donated enough to hit the specific **Target Goal**. If the target is not met, the funds remain locked.

## 🎥 Features
* **💎 Smart Contract Escrow:** Logic is written in Solidity and deployed on the Sepolia Testnet.
* **🔐 Role-Based Access Control (RBAC):** The "Withdraw" button and Manager Zone are cryptographically hidden from all users except the specific wallet address that deployed the contract.
* **🎨 Cyberpunk UI:** Custom "Dark Mode" interface featuring a real-time **HTML5 Canvas Meteor Shower** background animation.
* **⚡ Real-Time Updates:** The frontend (React + Ethers.js) listens to the blockchain state and updates the progress bar and balance instantly after transactions, without needing a page reload.
* **🛑 Prevention Mechanisms:** Smart contract `require` statements prevent unauthorized access and premature withdrawals.

## 🛠️ Tech Stack
* **Smart Contract:** Solidity (v0.8.0)
* **Development & Deployment:** Remix IDE
* **Blockchain:** Ethereum Sepolia Testnet
* **Wallet:** MetaMask
* **Frontend:** React.js (Vite)
* **Web3 Integration:** Ethers.js (v6)
* **Styling:** CSS3 & HTML5 Canvas (Custom Animations)

## 🚀 How to Run Locally

### Prerequisites
* **Node.js** (v18 or higher)
* **MetaMask Wallet** (Browser Extension) configured for Sepolia Testnet
* **Git**

### 1. Clone the Repository
```bash
git clone [https://github.com/YOUR_USERNAME/charity-vault.git](https://github.com/YOUR_USERNAME/charity-vault.git)
cd charity-vault

```

### Install Dependencies

This project uses `package.json` to manage dependencies (no `requirements.txt` needed).

```bash
npm install

```

### Configure Environment Variables

Create a `.env` file in the root directory and add your deployed contract address:

```env
VITE_CONTRACT_ADDRESS=YOUR_CONTRACT_ADDRESS

```

*(Note: Variables must start with `VITE_` to be exposed to the frontend)*

### Run the App

```bash
npm run dev

```

Open `http://localhost:5173` in your browser.

## 📜 Smart Contract Logic

The core logic resides in `Charity.sol`. It ensures that trust is automated.

```solidity
// Simplified Logic Snippet
function withdraw() public {
    require(msg.sender == manager, "Only manager can withdraw");
    require(raisedAmount >= target, "Target not reached yet!");
    
    // Transfer logic...
}

```

## 🔒 Security Measures

* **Re-entrancy Protection:** State variables are updated *before* external calls (Checks-Effects-Interactions pattern).
* **Environment Security:** Contract addresses are loaded via `.env` files to avoid hardcoding.
* **Input Validation:** Strict checks ensures `0 ETH` transactions or invalid withdrawals are rejected immediately.

## 🤝 Contributing

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

Distributed under the MIT License.
