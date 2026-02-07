import { ethers } from "ethers";
import contractABI from "./kycABI.json"; // Ensure you have the ABI file

const CONTRACT_ADDRESS = "0xb941480d5d2da8ec5e4527ba9d8d359e904eaefc";

export const getContract = async () => {
    if (window.ethereum) {
        try {
            const provider = new ethers.BrowserProvider(window.ethereum);
            await window.ethereum.request({ method: "eth_requestAccounts" });
            const signer = await provider.getSigner(); // Await the signer
            return new ethers.Contract(CONTRACT_ADDRESS, contractABI, signer);
        } catch (error) {
            console.error("Error connecting to Ethereum wallet:", error);
            return null;
        }
    } else {
        console.error("Ethereum wallet not found");
        return null;
    }
};
