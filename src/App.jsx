import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import abi from './CharityVault.json';
import './App.css'; 
import CometShower from './CometShower'; 

const contractAddress = import.meta.env.VITE_CONTRACT_ADDRESS;

// --- MAIN APP COMPONENT ---
function App() {
  const [view, setView] = useState('landing'); 

  return (
    <>
      {/* GLOBAL ANIMATION */}
      <CometShower />
      
      {/* THE CONTENT */}
      <div className="app-content">
        {view === 'landing' ? (
          <LandingPage onEnter={() => setView('dashboard')} />
        ) : (
          <Dashboard />
        )}
      </div>
    </>
  );
}

// --- LANDING PAGE ---
function LandingPage({ onEnter }) {
  return (
    <div className="landing-container">
      <div className="grid-background"></div>
      
      <div className="hero-content">
        <div className="glitch-box">
          <h1 className="cyber-title">CHARITY_VAULT</h1>
          <p className="cyber-subtitle">// DECENTRALIZED. TRANSPARENT. IMMUTABLE.</p>
        </div>

        <p className="cyber-description">
          The old world is opaque. <br />
          We bring 100% on-chain transparency to donations. <br />
          Trust the code, not the middleman.
        </p>

        <ul className="feature-list">
          <li className="feature-item">⚡ Smart Contract Escrow</li>
          <li className="feature-item">🔒 Anti-Fraud Protection</li>
          <li className="feature-item">🌐 Global Ethereum Network</li>
        </ul>

        <button onClick={onEnter} className="cyber-button">
          [ INITIALIZE_PROTOCOL ]
        </button>
      </div>
    </div>
  );
}

// --- DASHBOARD (WITH CUSTOM POPUP) ---
function Dashboard() {
  const [balance, setBalance] = useState("0");
  const [target, setTarget] = useState("0");
  const [isManager, setIsManager] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [account, setAccount] = useState("");
  
  // 1. NEW STATE: For the custom popup
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const getContractData = async () => {
    if (!window.ethereum) {
      setIsLoading(false);
      return;
    }
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner(); 
      const contract = new ethers.Contract(contractAddress, abi, signer);

      const goal = await contract.getFunction("target")();
      const raised = await contract.raisedAmount();
      const managerAddress = await contract.manager();
      const myAddress = await signer.getAddress();

      setAccount(myAddress);
      setBalance(ethers.formatEther(raised)); 
      setTarget(ethers.formatEther(goal));
      
      if (managerAddress.toLowerCase() === myAddress.toLowerCase()) {
        setIsManager(true);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getContractData();
  }, []);

  // 2. HELPER: Trigger the custom modal instead of alert()
  const openModal = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalMessage("");
  };

  async function donate() {
    if (!window.ethereum) return alert("Please install MetaMask!");
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, abi, signer);

    try {
      const tx = await contract.donate({ value: ethers.parseEther("0.0001") });
      await tx.wait();
      
      // 3. USE CUSTOM MODAL
      openModal("DONATION_SUCCESSFUL // THANK_YOU_USER");
      
      getContractData(); 
      
    } catch (error) {
      console.error("Donation failed:", error);
    }
  }

  async function withdraw() {
    if (!window.ethereum) return;
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const contract = new ethers.Contract(contractAddress, abi, signer);

    try {
      const tx = await contract.withdraw();
      await tx.wait();
      
      // 3. USE CUSTOM MODAL
      openModal("FUNDS_WITHDRAWN // TRANSFER_COMPLETE");
      
      getContractData(); 

    } catch (error) {
      alert("Withdrawal failed!");
    }
  }

  const progressPercentage = (Number(balance) / Number(target)) * 100;
  const safeProgress = Math.min(progressPercentage, 100);

  if (isLoading) return <div className="loader-container"><div className="loader">LOADING_CHAIN_DATA...</div></div>;

  return (
    <div className="dashboard-container">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">VAULT_STATUS</h1>
          <div className="badge">
            USER: {account.slice(0, 6)}...{account.slice(-4)}
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-box">
            <p className="stat-label">TARGET</p>
            <div className="stat-content">
              <span className="stat-number">{target}</span>
              <span className="stat-unit">ETH</span>
            </div>
          </div>

          <div className="stat-box">
            <p className="stat-label">LOCKED</p>
            <div className="stat-content">
              <span className="stat-number">{balance}</span>
              <span className="stat-unit">ETH</span>
            </div>
          </div>
        </div>

        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${safeProgress}%` }}></div>
        </div>
        <p className="progress-text">FUNDING_PROGRESS: {safeProgress.toFixed(2)}%</p>
        
        <button onClick={donate} className="donate-button">
          EXECUTE_DONATION (0.0001 ETH)
        </button>

        {isManager && (
          <div className="manager-zone">
             <p className="manager-title">⚠️ ADMIN_ACCESS_GRANTED</p>
             <button onClick={withdraw} className="withdraw-button">
               WITHDRAW_ASSETS
             </button>
          </div>
        )}
      </div>

      {/* 4. RENDER THE MODAL IF showModal IS TRUE */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h2 className="modal-title">TRANSACTION_CONFIRMED</h2>
            <p className="modal-message">{modalMessage}</p>
            <button onClick={closeModal} className="modal-button">
              [ ACKNOWLEDGE ]
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;