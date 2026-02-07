import { useState, useEffect } from "react";
import { BrowserProvider, Contract } from "ethers";
import kycABI from "../blockchain/kycABI.json";
import "bootstrap/dist/css/bootstrap.min.css";
import CryptoJS from "crypto-js";

// ✅ Replace this with your smart contract address
const CONTRACT_ADDRESS = "0xb82999e0458d92d133d1cb81f37e4620a02188ce";

function AdminPanel({ walletAddress }) {
    const [isAdmin, setIsAdmin] = useState(false);
    const [userAddress, setUserAddress] = useState("");
    const [ipfsCid, setIpfsCid] = useState("");
    const [secretKey, setSecretKey] = useState("");
    const [decryptedData, setDecryptedData] = useState("");
    const [validity, setValidity] = useState(null);
    const [reason, setReason] = useState("");
    const [verificationHistory, setVerificationHistory] = useState([]);
    const [readContract, setReadContract] = useState(null);
    const [writeContract, setWriteContract] = useState(null);
    const [adminAddress, setAdminAddress] = useState("");
    const [activeSection, setActiveSection] = useState("decrypt");
    const [submittedUsers, setSubmittedUsers] = useState([]);

    useEffect(() => {
        const init = async () => {
            if (!window.ethereum) {
                alert("🦊 Please install MetaMask to use this panel.");
                return;
            }
            try {
                const provider = new BrowserProvider(window.ethereum);
                const signer = await provider.getSigner();
                setReadContract(new Contract(CONTRACT_ADDRESS, kycABI, provider));
                setWriteContract(new Contract(CONTRACT_ADDRESS, kycABI, signer));
            } catch (error) {
                console.error("❌ Contract init failed:", error);
            }
        };
        init();
    }, []);

    useEffect(() => {
        if (walletAddress && readContract) {
            (async () => {
                try {
                    const isAdminStatus = await readContract.admins(walletAddress);
                    setIsAdmin(isAdminStatus);
                } catch (error) {
                    console.error("❌ Failed to check admin status:", error);
                }
            })();
        }
    }, [walletAddress, readContract]);

    const decryptKYCData = async () => {
        try {
            if (!ipfsCid || !secretKey) {
                alert("⚠️ Enter CID and Secret Key.");
                return;
            }

            const response = await fetch(`https://gateway.pinata.cloud/ipfs/${ipfsCid}`);
            if (!response.ok) throw new Error("❌ Unable to fetch from IPFS");

            const encryptedText = await response.text();
            const bytes = CryptoJS.AES.decrypt(encryptedText, secretKey);
            const decryptedText = bytes.toString(CryptoJS.enc.Utf8);

            if (!decryptedText) throw new Error("❌ Incorrect key or corrupted data");

            const json = JSON.parse(decryptedText);
            setDecryptedData(JSON.stringify(json, null, 2));

            if (json.walletAddress || json.address) {
                setUserAddress(json.walletAddress || json.address);
            }

        } catch (error) {
            console.error("❌ Decryption failed:", error);
            alert("❌ Decryption failed. See console for details.");
            setDecryptedData("");
        }
    };

    const checkValidity = async () => {
        try {
            const result = await readContract.isKYCValid(userAddress);
            setValidity(result);
        } catch (error) {
            console.error("❌ Validity check failed:", error);
            alert("❌ Failed to check KYC validity.");
        }
    };

    const verifyUser = async () => {
        if (!decryptedData) {
            alert("⚠️ Decrypt KYC data first.");
            return;
        }
        try {
            await writeContract.verifyKYC(userAddress);
            alert("✅ KYC Verified.");
            setValidity(true);
        } catch (error) {
            console.error("❌ Verification failed:", error);
            alert("❌ Verification failed.");
        }
    };

    const revokeKYC = async () => {
        try {
            await writeContract.revokeKYC(userAddress, reason);
            alert("🚫 KYC Revoked.");
            setValidity(false);
            setReason("");
        } catch (error) {
            console.error("❌ Revoke failed:", error);
            alert("❌ Revoke failed.");
        }
    };

    const fetchVerificationHistory = async () => {
        try {
            const history = await readContract.getVerificationHistory(userAddress);
            setVerificationHistory(history);
        } catch (error) {
            console.error("❌ History fetch failed:", error);
            alert("❌ Failed to fetch verification history.");
        }
    };

    const addAdmin = async () => {
        if (!adminAddress) return alert("⚠️ Enter address to add.");
        try {
            await writeContract.addAdmin(adminAddress);
            alert("✅ Admin added.");
            setAdminAddress("");
        } catch (error) {
            console.error("❌ Add admin failed:", error);
            alert("❌ Add admin failed.");
        }
    };

    const removeAdmin = async () => {
        if (!adminAddress) return alert("⚠️ Enter address to remove.");
        try {
            await writeContract.removeAdmin(adminAddress);
            alert("✅ Admin removed.");
            setAdminAddress("");
        } catch (error) {
            console.error("❌ Remove admin failed:", error);
            alert("❌ Remove admin failed.");
        }
    };

    const fetchSubmittedUsers = async () => {
        try {
            const users = await readContract.getAllSubmittedUsers(); // ✅ Ensure this method exists in smart contract
            setSubmittedUsers(users);
        } catch (error) {
            console.error("❌ Fetch submitted users failed:", error);
            alert("❌ Failed to fetch submitted users.");
        }
    };

    if (!isAdmin) {
        return (
            <div className="container mt-5 text-center">
                <h3>🚫 Access Denied</h3>
                <p>This wallet is not authorized to access the Admin Panel.</p>
            </div>
        );
    }

    const SectionButton = ({ label, section }) => (
        <button
            className={`btn btn-outline-primary m-2 ${activeSection === section ? "active" : ""}`}
            onClick={() => setActiveSection(section)}
        >
            {label}
        </button>
    );

    return (
        <div className="container mt-4">
            <h2 className="text-center">🔐 Admin Dashboard</h2>
            <p><strong>Connected Wallet:</strong> {walletAddress}</p>

            <div className="d-flex justify-content-center flex-wrap">
                <SectionButton label="🔓 Decrypt KYC" section="decrypt" />
                <SectionButton label="✅ Manage KYC" section="manage" />
                <SectionButton label="👮‍♂️ Admin Controls" section="admin" />
                <SectionButton label="📄 Submitted KYC Users" section="submitted" />
            </div>

            {activeSection === "decrypt" && (
                <div className="mt-4">
                    <input className="form-control mb-3" placeholder="IPFS CID" value={ipfsCid} onChange={(e) => setIpfsCid(e.target.value)} />
                    <input type="password" className="form-control mb-3" placeholder="Secret Key" value={secretKey} onChange={(e) => setSecretKey(e.target.value)} />
                    <button className="btn btn-secondary" onClick={decryptKYCData}>🔓 Decrypt</button>

                    {decryptedData && (
                        <div className="alert alert-success mt-3">
                            <strong>Decrypted KYC:</strong>
                            <pre>{decryptedData}</pre>
                        </div>
                    )}
                </div>
            )}

            {activeSection === "manage" && (
                <div className="mt-4">
                    <input className="form-control mb-3" placeholder="User Wallet Address" value={userAddress} onChange={(e) => {
                        setUserAddress(e.target.value);
                        setValidity(null);
                        setVerificationHistory([]);
                    }} />
                    <div className="d-flex gap-2 flex-wrap mb-3">
                        <button className="btn btn-warning" onClick={checkValidity}>🔍 Check Validity</button>
                        <button className="btn btn-success" onClick={verifyUser} disabled={!decryptedData}>✅ Verify</button>
                        <button className="btn btn-info" onClick={fetchVerificationHistory}>📜 View History</button>
                    </div>
                    <input className="form-control mb-2" placeholder="Revoke Reason" value={reason} onChange={(e) => setReason(e.target.value)} />
                    <button className="btn btn-danger" onClick={revokeKYC} disabled={!reason}>🚫 Revoke</button>

                    {validity !== null && (
                        <p className="mt-2">
                            <strong>Validity:</strong>{" "}
                            <span className={`badge ${validity ? "bg-success" : "bg-danger"}`}>
                                {validity ? "✅ Valid" : "❌ Invalid"}
                            </span>
                        </p>
                    )}

                    {verificationHistory.length > 0 && (
                        <div className="mt-3">
                            <h6>Verification History</h6>
                            <ul className="list-group">
                                {verificationHistory.map((entry, idx) => (
                                    <li className="list-group-item" key={idx}>
                                        {entry.isVerified ? "✅ Verified" : "❌ Not Verified"} |{" "}
                                        {new Date(Number(entry.timestamp) * 1000).toLocaleString()} | By: {entry.verifier}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}

            {activeSection === "admin" && (
                <div className="mt-4">
                    <h5>Admin Management</h5>
                    <div className="d-flex gap-2 flex-wrap mb-3">
                        <input className="form-control" placeholder="Admin Address" value={adminAddress} onChange={(e) => setAdminAddress(e.target.value)} />
                        <button className="btn btn-outline-success" onClick={addAdmin}>➕ Add</button>
                        <button className="btn btn-outline-danger" onClick={removeAdmin}>➖ Remove</button>
                    </div>
                </div>
            )}

            {activeSection === "submitted" && (
                <div className="mt-4">
                    <h5>📄 Submitted Users</h5>
                    <button className="btn btn-outline-info mb-3" onClick={fetchSubmittedUsers}>🔄 Load Users</button>
                    {submittedUsers.length > 0 ? (
                        <ul className="list-group">
                            {submittedUsers.map((addr, idx) => (
                                <li key={idx} className="list-group-item">{addr}</li>
                            ))}
                        </ul>
                    ) : (
                        <p>No users found or not loaded yet.</p>
                    )}
                </div>
            )}
        </div>
    );
}

export default AdminPanel;


/*
import React, { useState, useEffect } from 'react';
import Web3 from 'web3';
import kycABI from '../blockchain/kycABI.json';

const contractAddress = "0xb941480d5d2da8ec5e4527ba9d8d359e904eaefc";

const AdminPanel = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState('');
  const [users, setUsers] = useState([]);
  const [revokeReason, setRevokeReason] = useState({});

  useEffect(() => {
    const init = async () => {
      try {
        if (window.ethereum) {
          const web3Instance = new Web3(window.ethereum);
          await window.ethereum.request({ method: 'eth_requestAccounts' });

          const accounts = await web3Instance.eth.getAccounts();
          const contractInstance = new web3Instance.eth.Contract(kycABI, contractAddress);

          setWeb3(web3Instance);
          setAccount(accounts[0]);
          setContract(contractInstance);

          const submittedUsers = await contractInstance.methods.getAllSubmittedUsers().call();
          setUsers(submittedUsers);
        } else {
          alert("Please install MetaMask to use this app.");
        }
      } catch (error) {
        console.error("Initialization error:", error);
        alert("Failed to load contract or users. Check console for details.");
      }
    };
    init();
  }, []);

  const handleInputChange = (e, user) => {
    setRevokeReason(prev => ({ ...prev, [user]: e.target.value }));
  };

  const requestConsent = async (userAddress) => {
    try {
      await contract.methods.requestConsent(userAddress).send({ from: account });
      alert("Consent requested");
    } catch (err) {
      console.error("Request consent error:", err);
      alert("Error while requesting consent.");
    }
  };

  const getEncryptedKey = async (userAddress) => {
    try {
      const user = await contract.methods.users(userAddress).call();
      if (!user.consentGiven) {
        alert("User has not given consent yet.");
        return;
      }

      const key = await contract.methods.getEncryptedSecretKey(userAddress).call({ from: account });
      alert(`Encrypted Secret Key: ${key}`);
    } catch (err) {
      console.error("Get encrypted key error:", err);
      alert("Error fetching encrypted key.");
    }
  };

  const verifyKYC = async (userAddress) => {
    try {
      await contract.methods.verifyKYC(userAddress).send({ from: account });
      alert("KYC verified");
    } catch (err) {
      console.error("Verify KYC error:", err);
      alert("Error verifying KYC.");
    }
  };

  const revokeKYC = async (userAddress) => {
    try {
      const reason = revokeReason[userAddress] || '';
      await contract.methods.revokeKYC(userAddress, reason).send({ from: account });
      alert("KYC revoked");
    } catch (err) {
      console.error("Revoke KYC error:", err);
      alert("Error revoking KYC.");
    }
  };

  const viewHistory = async (userAddress) => {
    try {
      const history = await contract.methods.getVerificationHistory(userAddress).call();
      alert(JSON.stringify(history, null, 2));
    } catch (err) {
      console.error("View history error:", err);
      alert("Error viewing verification history.");
    }
  };

  return (
    <div className="container my-5">
      <h1 className="text-center mb-4 text-primary">e-KYC Blockchain System</h1>
      <h2 className="text-center mb-5 text-secondary">Admin Panel</h2>

      {users.length === 0 ? (
        <div className="alert alert-info text-center">No submitted users found.</div>
      ) : (
        <div className="row g-4">
          {users.map((user) => (
            <div key={user} className="col-md-6 col-lg-4">
              <div className="card shadow border-primary h-100">
                <div className="card-body">
                  <h6 className="card-subtitle mb-3 text-muted"><strong>User:</strong><br /><span className="text-break">{user}</span></h6>

                  <div className="d-grid gap-2 mb-3">
                    <button onClick={() => requestConsent(user)} className="btn btn-primary btn-sm">
                      Request Consent
                    </button>
                    <button onClick={() => getEncryptedKey(user)} className="btn btn-success btn-sm">
                      Get Secret Key
                    </button>
                    <button onClick={() => verifyKYC(user)} className="btn btn-warning btn-sm">
                      Verify KYC
                    </button>
                    <button onClick={() => viewHistory(user)} className="btn btn-info btn-sm text-white">
                      View History
                    </button>
                  </div>

                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Reason for Revoke"
                      value={revokeReason[user] || ''}
                      onChange={(e) => handleInputChange(e, user)}
                    />
                    <button
                      onClick={() => revokeKYC(user)}
                      className="btn btn-danger"
                    >
                      Revoke
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
*/
