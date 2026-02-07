/*import { uploadToIPFS } from "./ipfs";
import { ethers } from "ethers";

export const submitKYC = async (contract, kycData, userSecretKey) => {
    try {
        console.log("📝 Preparing KYC Submission...");

        if (!userSecretKey) {
            throw new Error("❌ Secret Key is missing! Cannot encrypt KYC data.");
        }

        // 📤 Step 1: Upload KYC Data to IPFS
        console.log("📤 Uploading KYC data to IPFS...");
        const result = await uploadToIPFS(kycData, userSecretKey);

        if (!result) {
            throw new Error("❌ Failed to upload KYC data to IPFS.");
        }

        const { cid, bytes32CID } = result; // Extract CID and bytes32CID
        if (!bytes32CID) {
            throw new Error("❌ Invalid bytes32CID from IPFS upload.");
        }

        console.log("📜 Submitting KYC with bytes32CID:", bytes32CID);

        // ✅ Ensure bytes32CID is 32 bytes long
        const formattedCID = ethers.utils.hexZeroPad(bytes32CID, 32);
        console.log("📦 Formatted bytes32CID:", formattedCID);

        // 📜 Step 2: Submit KYC to the Smart Contract
        console.log("⛓️ Sending KYC to Smart Contract...");
        const tx = await contract.submitKYC(formattedCID);

        console.log("🚀 Transaction Sent! Waiting for confirmation...");
        console.log("🔄 Raw Transaction Response:", tx);

        // ✅ Wait for Transaction Confirmation
        const receipt = await tx.wait();

        console.log("✅ KYC Submitted Successfully!");
        console.log("🔗 Transaction Hash:", tx.hash);
        console.log("🔗 Confirmed Transaction Hash:", receipt.transactionHash);

        return receipt.transactionHash; // Return Tx Hash for frontend usage
    } catch (error) {
        console.error("❌ KYC Submission Failed:", error);
        throw new Error(`KYC Submission Failed: ${error.message}`);
    }
};
*/
// src/blockchain/SubmitKyc.js
import { uploadToIPFS } from "./ipfs";
import Swal from "sweetalert2";
import { submitKYC as contractSubmitKYC } from "./contractInteraction";

export const submitKYC = async (contract, kycData, userSecretKey) => {
    try {
        await Swal.fire({
            title: "📝 Preparing KYC Submission...",
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading(),
        });

        if (!userSecretKey) throw new Error("Secret Key is missing! Cannot encrypt KYC data.");

        const { cid, bytes32CID } = await uploadToIPFS(kycData, userSecretKey);
        if (!cid || !bytes32CID) throw new Error("Failed to upload KYC data to IPFS.");

        await Swal.fire({
            title: "⛓️ Submitting to Blockchain...",
            allowOutsideClick: false,
            didOpen: () => Swal.showLoading(),
        });

        const tx = await contractSubmitKYC(bytes32CID);
        const receipt = await tx.wait();

        await Swal.fire({
            icon: "success",
            title: "🎉 KYC Submitted Successfully!",
            html: `
                <p><strong>CID:</strong> <code>${cid}</code></p>
                <p><strong>Transaction Hash:</strong> <code>${receipt.transactionHash}</code></p>
            `,
            confirmButtonText: "OK",
        });

        return receipt.transactionHash;
    } catch (error) {
        console.error("❌ KYC Submission Failed:", error);

        await Swal.fire({
            icon: "error",
            title: "❌ Submission Failed",
            text: error.message,
            confirmButtonText: "Try Again",
        });

        throw new Error(`KYC Submission Failed: ${error.message}`);
    }
};
