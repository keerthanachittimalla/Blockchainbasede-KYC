import { useState } from "react";

function WalletConnect({ setWalletAddress }) {
    const [connectedAddress, setConnectedAddress] = useState(null);

    const connectWallet = async () => {
        if (window.ethereum) {
            const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
            setConnectedAddress(accounts[0]);
            setWalletAddress(accounts[0]);
        } else {
            alert("MetaMask is not installed!");
        }
    };

    return (
        <button className="btn btn-warning m-2" onClick={connectWallet}>
            {connectedAddress ? `Wallet: ${connectedAddress.slice(0, 6)}...${connectedAddress.slice(-4)}` : "Connect MetaMask"}
        </button>
    );
}

export default WalletConnect;
