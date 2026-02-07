import React, { useEffect } from "react";
import confetti from "canvas-confetti";

const SuccessPage = ({ cid, txHash }) => {
  const ipfsLink = `https://ipfs.io/ipfs/${cid}`;
  const etherscanLink = `https://sepolia.etherscan.io/tx/${txHash}`;

  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }, []);

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <div
      style={{
        textAlign: "center",
        padding: "2rem",
        fontFamily: "Segoe UI, sans-serif",
        backgroundColor: "#f0fff4",
        borderRadius: "16px",
        margin: "2rem auto",
        maxWidth: "700px",
        boxShadow: "0 6px 16px rgba(0, 0, 0, 0.1)"
      }}
    >
      <h2 style={{ color: "#2ecc71", fontSize: "1.8rem", marginBottom: "1rem" }}>
        ✅ KYC Submission Successful!
      </h2>

      <div style={{ textAlign: "left", fontSize: "1rem", lineHeight: "1.6" }}>
        <p>
          <strong>CID:</strong>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              wordBreak: "break-all",
              background: "#ffffff",
              padding: "0.4rem 0.6rem",
              borderRadius: "6px",
              marginTop: "0.3rem",
              overflowX: "auto"
            }}
          >
            <span style={{ flexGrow: 1 }}>{cid}</span>
            <button
              onClick={() => handleCopy(cid)}
              style={{
                padding: "0.3rem 0.5rem",
                borderRadius: "4px",
                backgroundColor: "#2d8cf0",
                color: "white",
                border: "none",
                cursor: "pointer"
              }}
            >
              Copy
            </button>
          </div>
        </p>

        <p>
          🔗 View on IPFS:{" "}
          <a href={ipfsLink} target="_blank" rel="noopener noreferrer" style={{ color: "#2d8cf0" }}>
            {ipfsLink}
          </a>
        </p>

        <p>
          <strong>Transaction Hash:</strong>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              wordBreak: "break-all",
              background: "#ffffff",
              padding: "0.4rem 0.6rem",
              borderRadius: "6px",
              marginTop: "0.3rem",
              overflowX: "auto"
            }}
          >
            <span style={{ flexGrow: 1 }}>{txHash}</span>
            <button
              onClick={() => handleCopy(txHash)}
              style={{
                padding: "0.3rem 0.5rem",
                borderRadius: "4px",
                backgroundColor: "#2d8cf0",
                color: "white",
                border: "none",
                cursor: "pointer"
              }}
            >
              Copy
            </button>
          </div>
        </p>

        <p>
          🔍 Verify on Etherscan:{" "}
          <a href={etherscanLink} target="_blank" rel="noopener noreferrer" style={{ color: "#2d8cf0" }}>
            {etherscanLink}
          </a>
        </p>
      </div>

      <p
        style={{
          marginTop: "2rem",
          fontStyle: "italic",
          color: "#555",
          fontSize: "1rem"
        }}
      >
        <b>⏳ Please wait while your KYC gets verified on Blockchain...</b>
      </p>
    </div>
  );
};

export default SuccessPage;
