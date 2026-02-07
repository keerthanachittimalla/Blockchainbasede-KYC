/*import contractABI from "./kycABI.json";
import { ethers } from "ethers";

// ✅ Replace with your deployed contract address
const CONTRACT_ADDRESS = "0xb941480d5d2da8ec5e4527ba9d8d359e904eaefc";
const CONTRACT_ABI = contractABI;

// 🌐 Get Contract Instance
async function getContract() {
    if (!window.ethereum) {
        alert("MetaMask is not installed. Please install it.");
        return null;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
}

// 📝 Submit KYC
export async function submitKYC(bytes32CID) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const formatted = ethers.zeroPadValue(bytes32CID, 32);
        const tx = await contract.submitKYC(formatted);
        console.log("📤 Transaction sent:", tx.hash);

        await tx.wait();
        console.log("✅ KYC Submitted on-chain");
        alert("✅ KYC Submitted Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Submission Failed:", error);
        alert(`❌ KYC Submission Failed: ${error.message}`);
    }
}

// 🔄 Renew KYC
export async function renewKYC(bytes32CID) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const formatted = ethers.zeroPadValue(bytes32CID, 32);
        const tx = await contract.renewKYC(formatted);
        console.log("🔄 Renew Transaction:", tx.hash);

        await tx.wait();
        console.log("🔁 KYC Renewed");
        alert("🔄 KYC Renewed Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Renewal Failed:", error);
        alert(`❌ KYC Renewal Failed: ${error.message}`);
    }
}

// ✅ Verify KYC
export async function verifyKYC(userAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.verifyKYC(userAddress);
        console.log("🔍 Verification TX:", tx.hash);

        await tx.wait();
        console.log("✅ KYC Verified");
        alert("✅ KYC Verified Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Verification Failed:", error);
        alert(`❌ KYC Verification Failed: ${error.message}`);
    }
}

// 🚫 Revoke KYC
export async function revokeKYC(userAddress, reason) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.revokeKYC(userAddress, reason);
        console.log("⛔ Revoking KYC:", tx.hash);

        await tx.wait();
        console.log("❌ KYC Revoked");
        alert("🚨 KYC Revoked Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Revocation Failed:", error);
        alert(`❌ KYC Revocation Failed: ${error.message}`);
    }
}

// 🔍 Check KYC Status
export async function checkKYCStatus(userAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const isValid = await contract.isKYCValid(userAddress);
        console.log(`🔍 KYC for ${userAddress} is ${isValid ? "Valid" : "Invalid"}`);
        alert(`🔍 KYC Status: ${isValid ? "✅ Valid" : "❌ Invalid"}`);
        return isValid;
    } catch (error) {
        console.error("❌ KYC Status Check Failed:", error);
        alert(`❌ KYC Status Check Failed: ${error.message}`);
    }
}

// 🧑‍💼 Add Admin
export async function addAdmin(newAdminAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.addAdmin(newAdminAddress);
        console.log("🧑‍💼 Add Admin TX:", tx.hash);

        await tx.wait();
        console.log("✅ Admin add confirmed or initiated");
        alert("🧑‍💼 Admin Add Request Submitted or Confirmed!");
        return tx;
    } catch (error) {
        console.error("❌ Admin Addition Failed:", error);
        alert(`❌ Admin Addition Failed: ${error.message}`);
    }
}

// 🗑️ Remove Admin
export async function removeAdmin(adminAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.removeAdmin(adminAddress);
        console.log("🗑️ Remove Admin TX:", tx.hash);

        await tx.wait();
        console.log("✅ Admin removed");
        alert("🗑️ Admin Removed Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ Admin Removal Failed:", error);
        alert(`❌ Admin Removal Failed: ${error.message}`);
    }
}

// 🧾 KYC Verification History
export async function getKYCVerificationHistory(userAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const history = await contract.verificationHistory(userAddress);
        console.log(`📜 Verification History for ${userAddress}:`, history);
        return history;
    } catch (error) {
        console.error("❌ Fetching KYC history failed:", error);
        alert(`❌ Failed to fetch KYC history: ${error.message}`);
    }
}
*/
// src/blockchain/contractInteraction.js

// contractInteraction.js
import contractABI from "./kycABI.json";
import { ethers } from "ethers";

const CONTRACT_ADDRESS = "0xb941480d5d2da8ec5e4527ba9d8d359e904eaefc";

async function getContract() {
    if (!window.ethereum) {
        alert("MetaMask is not installed. Please install it.");
        return null;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new ethers.Contract(CONTRACT_ADDRESS, contractABI, signer);
}

export async function submitKYC(cid) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.submitKYC(cid);
        await tx.wait();
        return tx.hash;
    } catch (error) {
        console.error("KYC Submission Failed:", error);
        throw error;
    }
}

export async function renewKYC(bytes32CID) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const formatted = ethers.zeroPadValue(bytes32CID, 32);
        const tx = await contract.renewKYC(formatted);
        await tx.wait();
        alert("🔄 KYC Renewed Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Renewal Failed:", error);
        alert(`❌ KYC Renewal Failed: ${error.message}`);
    }
}

export async function verifyKYC(userAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.verifyKYC(userAddress);
        await tx.wait();
        alert("✅ KYC Verified Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Verification Failed:", error);
        alert(`❌ KYC Verification Failed: ${error.message}`);
    }
}

export async function revokeKYC(userAddress, reason) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.revokeKYC(userAddress, reason);
        await tx.wait();
        alert("🚨 KYC Revoked Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ KYC Revocation Failed:", error);
        alert(`❌ KYC Revocation Failed: ${error.message}`);
    }
}

export async function checkKYCStatus(userAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const isValid = await contract.isKYCValid(userAddress);
        alert(`🔍 KYC Status: ${isValid ? "✅ Valid" : "❌ Invalid"}`);
        return isValid;
    } catch (error) {
        console.error("❌ KYC Status Check Failed:", error);
        alert(`❌ KYC Status Check Failed: ${error.message}`);
    }
}

export async function addAdmin(newAdminAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.addAdmin(newAdminAddress);
        await tx.wait();
        alert("🧑‍💼 Admin Add Request Submitted or Confirmed!");
        return tx;
    } catch (error) {
        console.error("❌ Admin Addition Failed:", error);
        alert(`❌ Admin Addition Failed: ${error.message}`);
    }
}

export async function removeAdmin(adminAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const tx = await contract.removeAdmin(adminAddress);
        await tx.wait();
        alert("🗑️ Admin Removed Successfully!");
        return tx;
    } catch (error) {
        console.error("❌ Admin Removal Failed:", error);
        alert(`❌ Admin Removal Failed: ${error.message}`);
    }
}

export async function getKYCVerificationHistory(userAddress) {
    try {
        const contract = await getContract();
        if (!contract) return;

        const history = await contract.verificationHistory(userAddress);
        console.log(`📜 Verification History for ${userAddress}:`, history);
        return history;
    } catch (error) {
        console.error("❌ Fetching KYC history failed:", error);
        alert(`❌ Failed to fetch KYC history: ${error.message}`);
    }
}
