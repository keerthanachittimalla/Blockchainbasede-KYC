/*import { useState } from "react";
import KYCForm from "./KYCForm";
import KYCStatus from "./KYCStatus";
import "bootstrap/dist/css/bootstrap.min.css";

function UserPanel({ walletAddress }) {
    const [kycCompleted, setKycCompleted] = useState(false);

    return (
        <div className="container text-center mt-4">
            <h2>User Dashboard</h2>
            <p><strong>Connected Wallet:</strong> {walletAddress}</p>

            {!kycCompleted ? (
                <KYCForm walletAddress={walletAddress} onKYCSubmit={() => setKycCompleted(true)} />
            ) : (
                <>
                    <KYCStatus walletAddress={walletAddress} />
                    <button className="btn btn-success m-2" onClick={() => alert("Access granted to Financial Organization!")}>
                        Grant Access to Financial Organization
                    </button>
                </>
            )}
        </div>
    );
}

export default UserPanel;
*/
import { useState, useEffect } from "react";
import Web3 from "web3";
import KYCForm from "./KYCForm";
import KYCStatus from "./KYCStatus";
import kycABI from "../blockchain/kycABI.json";
import "bootstrap/dist/css/bootstrap.min.css";

const contractAddress = "0xb941480d5d2da8ec5e4527ba9d8d359e904eaefc";

function UserPanel() {
    const [kycCompleted, setKycCompleted] = useState(false);
    const [web3, setWeb3] = useState(null);
    const [contract, setContract] = useState(null);
    const [walletAddress, setWalletAddress] = useState('');
    const [consentGiven, setConsentGiven] = useState(false);

    useEffect(() => {
        const init = async () => {
            if (window.ethereum) {
                const web3Instance = new Web3(window.ethereum);

                // Request user to connect their wallet
                const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
                const userWallet = accounts[0];

                const contractInstance = new web3Instance.eth.Contract(kycABI, contractAddress);

                setWeb3(web3Instance);
                setContract(contractInstance);
                setWalletAddress(userWallet);

                // Fetch consent status from smart contract
                const userData = await contractInstance.methods.users(userWallet).call();
                setConsentGiven(userData.consentGiven);
            } else {
                alert("Please install MetaMask to continue.");
            }
        };
        init();
    }, []);

    const giveConsent = async () => {
        try {
            await contract.methods.giveConsent().send({ from: walletAddress });
            alert("Consent given successfully.");
            setConsentGiven(true);
        } catch (err) {
            console.error("Consent error:", err);
            alert("Error giving consent.");
        }
    };

    return (
        <div className="container text-center mt-4">
            <h2>User Dashboard</h2>
            <p><strong>Connected Wallet:</strong> {walletAddress}</p>

            {!kycCompleted ? (
                <KYCForm walletAddress={walletAddress} onKYCSubmit={() => setKycCompleted(true)} />
            ) : (
                <>
                    <KYCStatus walletAddress={walletAddress} />

                    {!consentGiven && (
                        <button className="btn btn-primary m-2" onClick={giveConsent}>
                            Give Consent
                        </button>
                    )}

                    <button className="btn btn-success m-2" onClick={() => alert("Access granted to Financial Organization!")}>
                        Grant Access to Financial Organization
                    </button>
                </>
            )}
        </div>
    );
}

export default UserPanel;
