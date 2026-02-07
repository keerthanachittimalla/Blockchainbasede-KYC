/*import axios from "axios";
import CryptoJS from "crypto-js";
import { keccak256, toUtf8Bytes } from "ethers"; // For hashing
import { Buffer } from "buffer";

const PINATA_API_KEY = "b48842150101232d2d12";
const PINATA_SECRET_KEY = "c68477b18c6123741e712dc6f7a83ef3fb1c1cf0c76fc896e1dba9f5df554b85";

export const uploadToIPFS = async (kycData, userSecretKey) => {
    try {
        // ✅ Ensure Secret Key is Provided
        if (!userSecretKey) {
            throw new Error("❌ Encryption Error: userSecretKey is missing!");
        }

        console.log("🔐 Encrypting KYC Data...");
        const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(kycData), userSecretKey).toString();

        // 📤 Prepare FormData for IPFS Upload
        const formData = new FormData();
        formData.append("file", new Blob([encryptedData], { type: "application/json" }));

        const metadata = JSON.stringify({ name: "KYC Data", keyvalues: { encrypted: "true" } });
        formData.append("pinataMetadata", metadata);

        const options = JSON.stringify({ cidVersion: 1 });
        formData.append("pinataOptions", options);

        // 🚀 Upload to IPFS
        console.log("📤 Uploading encrypted KYC data to IPFS...");
        const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
                pinata_api_key: PINATA_API_KEY,
                pinata_secret_api_key: PINATA_SECRET_KEY
            }
        });

        const cid = res.data.IpfsHash; // Get CID from IPFS response
        console.log("✅ Encrypted KYC Data uploaded successfully! CID:", cid);

        // 🔗 Convert CID to bytes32 hash
        //*const bytes32CID = keccak256(toUtf8Bytes(cid));
        //console.log("📦 Hashed CID (bytes32):", bytes32CID);
        //const bytes32CID = keccak256(toUtf8Bytes(cid)).slice(0, 66); // Correct bytes32 size
        const bytes32CID = keccak256(toUtf8Bytes(cid));//Modified while doing popups changes
       
        //This change also made in the popups

        console.log("Encrypted KYC Data uploaded successfully!");
        console.log("CID:", cid);
        console.log("Hashed CID (bytes32):", bytes32CID);

        return { cid, bytes32CID };
    } catch (error) {
        console.error("❌ IPFS Upload Error:", error.message);
        return null;
    }
};
*/
// ipfs.js
import axios from "axios";
import CryptoJS from "crypto-js";

const PINATA_API_KEY = "b48842150101232d2d12";
const PINATA_SECRET_KEY = "c68477b18c6123741e712dc6f7a83ef3fb1c1cf0c76fc896e1dba9f5df554b85";

export const uploadToIPFS = async (kycData, userSecretKey) => {
    try {
        if (!userSecretKey) {
            throw new Error("Encryption Error: userSecretKey is missing!");
        }

        const encryptedData = CryptoJS.AES.encrypt(JSON.stringify(kycData), userSecretKey).toString();

        const formData = new FormData();
        formData.append("file", new Blob([encryptedData], { type: "application/json" }));

        const metadata = JSON.stringify({ name: "KYC Data", keyvalues: { encrypted: "true" } });
        formData.append("pinataMetadata", metadata);

        const options = JSON.stringify({ cidVersion: 1 });
        formData.append("pinataOptions", options);

        const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
            headers: {
                "Content-Type": "multipart/form-data",
                pinata_api_key: PINATA_API_KEY,
                pinata_secret_api_key: PINATA_SECRET_KEY
            }
        });

        const cid = res.data.IpfsHash;
        return cid;
    } catch (error) {
        console.error("IPFS Upload Error:", error.message);
        throw error;
    }
};

