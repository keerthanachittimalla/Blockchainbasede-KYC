/*import React, { useState } from "react";
import { submitKYC } from "../blockchain/contractInteraction";
import { uploadToIPFS } from "../blockchain/ipfs";
import { ToastContainer, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "bootstrap/dist/css/bootstrap.min.css";

function KYCForm({ connectedWallet, contract }) {
    const [kycDetails, setKYCDetails] = useState({
        fullName: "",
        dob: "",
        aadhaar: "",
        pan: "",
        address: "",
        phone: "",
        email: ""
    });

    const [userSecretKey, setUserSecretKey] = useState("");
    const [loading, setLoading] = useState(false);
    const [submissionDetails, setSubmissionDetails] = useState(null); // Holds CID + Tx hash

    const handleChange = (e) => {
        setKYCDetails({ ...kycDetails, [e.target.name]: e.target.value });
    };

    const handleSecretKeyChange = (e) => {
        setUserSecretKey(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (!userSecretKey) {
                toast.error("Please enter a Secret Key before submitting.");
                setLoading(false);
                return;
            }

            toast.info("🔐 Encrypting and uploading KYC Data...");
            const { cid, bytes32CID } = await uploadToIPFS(kycDetails, userSecretKey);
            if (!cid || !bytes32CID) {
                throw new Error("Failed to upload KYC data to IPFS.");
            }
            toast.success("✅ Data encrypted and uploaded to IPFS!");

            toast.info("📨 Submitting data to Smart Contract...");
            const txHash = await submitKYC(contract, bytes32CID);
            toast.success("✅ KYC Submitted to Blockchain!");

            // Store CID and Tx hash for showing to user
            setSubmissionDetails({ cid, txHash });
        } catch (error) {
            console.error("❌ Error submitting KYC:", error.message);
            toast.error("Submission failed. Please check console.");
        }

        setLoading(false);
    };

    if (submissionDetails) {
        return (
            <div className="container d-flex justify-content-center align-items-center vh-100">
                <div className="card p-4 shadow-lg text-center" style={{ width: "40rem", background: "#dff0d8", borderRadius: "10px" }}>
                    <h2 className="text-success mb-4">✅ KYC Submitted Successfully!</h2>
                    <p className="lead">Your KYC details are now on-chain.</p>
                    <p><strong>📦 IPFS CID:</strong> <code>{submissionDetails.cid}</code></p>
                    <p><strong>🔗 Transaction Hash:</strong> <code>{submissionDetails.txHash}</code></p>
                </div>
                <ToastContainer />
            </div>
        );
    }

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4 shadow-lg" style={{ width: "40rem", borderRadius: "10px", background:"Lavender" }}>
                <h2 className="text-center mb-3 text-warning bold">KYC DETAILS</h2>
                <h5 className="text-center text-muted mb-4">
                    Connected Wallet: <span className="text-primary">{connectedWallet}</span>
                </h5>

                <form onSubmit={handleSubmit}>
                    {["fullName", "dob", "aadhaar", "pan", "address", "phone", "email"].map(field => (
                        <div className="mb-3" key={field}>
                            <label className="form-label fw-bold">
                                {field.charAt(0).toUpperCase() + field.slice(1).replace("dob", "Date of Birth")}
                            </label>
                            <input
                                type={field === "dob" ? "date" : field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                                className="form-control"
                                name={field}
                                value={kycDetails[field]}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    ))}

                    <div className="mb-3">
                        <label className="form-label fw-bold">Secret Key</label>
                        <input type="password" className="form-control" placeholder="Enter Secret Key" value={userSecretKey} onChange={handleSecretKeyChange} required />
                    </div>

                    <button type="submit" className="btn btn-success w-100" disabled={loading}>
                        {loading ? "Processing..." : "✅ Submit KYC"}
                    </button>
                </form>
            </div>
            <ToastContainer />
        </div>
    );
}

export default KYCForm;
*/
// src/components/KYCForm.js
// KYCForm.js
// src/components/KYCForm.js

import React, { useState } from "react";
import { submitKYC } from "../blockchain/contractInteraction";
import { uploadToIPFS } from "../blockchain/ipfs";
import SuccessPage from "./SuccessPage";
import "bootstrap/dist/css/bootstrap.min.css";

function KYCForm({ connectedWallet }) {
    const [kycDetails, setKYCDetails] = useState({
        fullName: "",
        dob: "",
        aadhaar: "",
        pan: "",
        address: "",
        phone: "",
        email: ""
    });

    const [userSecretKey, setUserSecretKey] = useState("");
    const [loading, setLoading] = useState(false);
    const [successData, setSuccessData] = useState(null);

    const handleChange = (e) => {
        setKYCDetails({ ...kycDetails, [e.target.name]: e.target.value });
    };

    const handleSecretKeyChange = (e) => {
        setUserSecretKey(e.target.value);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (!userSecretKey) {
                alert("Please enter a Secret Key before submitting.");
                setLoading(false);
                return;
            }

            alert("Encrypting and uploading KYC data to IPFS...");
            const cid = await uploadToIPFS(kycDetails, userSecretKey);
            alert(`✅ Encrypted and uploaded! CID: ${cid}`);

            alert("Submitting CID to Smart Contract...");
            const txHash = await submitKYC(cid);
            alert(`✅ Submitted to blockchain! Tx Hash: ${txHash}`);

            setSuccessData({ cid, txHash });
        } catch (error) {
            console.error("Error during KYC submission:", error.message);
            alert("Something went wrong. Please check the console.");
        }

        setLoading(false);
    };

    if (successData) {
        return <SuccessPage cid={successData.cid} txHash={successData.txHash} />;
    }

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4 shadow-lg" style={{ width: "40rem", borderRadius: "10px", backgroundColor: "Lavender" }}>
                <h2 className="text-center mb-3">KYC Details</h2>
                <h5 className="text-center text-muted mb-4">
                    Connected Wallet: <span className="text-primary">{connectedWallet}</span>
                </h5>

                <h4 className="mb-3 text-center">KYC Submission Form</h4>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Full Name</label>
                        <input type="text" className="form-control" name="fullName" value={kycDetails.fullName} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Date of Birth</label>
                        <input type="date" className="form-control" name="dob" value={kycDetails.dob} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Aadhaar</label>
                        <input type="text" className="form-control" name="aadhaar" value={kycDetails.aadhaar} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">PAN</label>
                        <input type="text" className="form-control" name="pan" value={kycDetails.pan} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Address</label>
                        <input type="text" className="form-control" name="address" value={kycDetails.address} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Phone</label>
                        <input type="tel" className="form-control" name="phone" value={kycDetails.phone} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Email</label>
                        <input type="email" className="form-control" name="email" value={kycDetails.email} onChange={handleChange} required />
                    </div>
                    <div className="mb-3">
                        <label className="form-label fw-bold">Secret Key</label>
                        <input type="password" className="form-control" placeholder="Enter Secret Key" value={userSecretKey} onChange={handleSecretKeyChange} required />
                    </div>

                    <button type="submit" className="btn btn-success w-100" disabled={loading}>
                        {loading ? "Processing..." : "Submit KYC"}
                    </button>
                </form>
            </div>
        </div>
    );
}

export default KYCForm;


