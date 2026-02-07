import React, { useState } from "react";
import { getContract } from "../blockchain/kycContract";

const KYCStatus = ({ connectedWallet }) => {
    const [kycHash, setKycHash] = useState("");

    const checkStatus = async () => {
        if (!connectedWallet) {
            alert("Connect your wallet first!");
            return;
        }

        try {
            const contract = await getContract();
            const hash = await contract.getKYCStatus();
            setKycHash(hash);
        } catch (error) {
            console.error("Error fetching KYC Status:", error);
        }
    };

    return (
        <div>
            <h2>KYC Status</h2>
            <button onClick={checkStatus}>Check Status</button>
            {kycHash && <p>Your KYC IPFS Hash: {kycHash}</p>}
        </div>
    );
};

export default KYCStatus;
