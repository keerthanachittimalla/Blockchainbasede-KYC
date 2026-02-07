# Blockchain-Based e-KYC System Using DLT

## Project Overview
In today’s digital-first world, Know Your Customer (KYC) procedures play a vital role in verifying user identities across banking, financial, and government sectors. However, traditional KYC systems are centralized, prone to data breaches, and require customers to repeatedly submit the same information to different institutions.  
This project proposes a **blockchain-based e-KYC system** that leverages **Ethereum smart contracts** and **decentralized storage (IPFS)** to create a single, secure, and reusable KYC record. The system ensures data integrity, transparency, privacy, and user-controlled access while significantly reducing redundancy in KYC verification processes.

## Problem Statement
Financial institutions often require customers to undergo separate KYC processes, leading to redundancy, increased costs, and poor user experience. This project addresses the challenge by using **Distributed Ledger Technology (DLT)** and **smart contracts** to create a single verified KYC record that can be securely shared across multiple institutions without exposing sensitive data.

## System Architecture
- **User Authentication**: MetaMask wallet-based login
- **Encryption**: AES encryption using a user-provided secret key
- **Storage**: Encrypted KYC data stored on IPFS via Pinata
- **Blockchain Layer**: Ethereum smart contract stores IPFS CID (bytes32)
- **Verification**: Admin verifies and approves/rejects KYC requests

## Workflow
1. User authenticates using MetaMask
2. User submits KYC details
3. KYC data is encrypted using AES
4. Encrypted data is uploaded to IPFS (Pinata)
5. IPFS CID is stored on Ethereum smart contract
6. Admin reviews, verifies, and approves/rejects KYC

## Features
- Decentralized identity verification
- AES-encrypted KYC data storage
- Immutable and tamper-proof blockchain records
- User-controlled access to sensitive information
- Transparent and auditable verification process

## Technology Stack
- **Blockchain**: Ethereum
- **Smart Contracts**: Solidity
- **Storage**: IPFS (Pinata)
- **Frontend**: React.js
- **Wallet Integration**: MetaMask
- **Development Tools**: Remix IDE
- **Security**: AES Encryption

## Future Enhancements
- Role-based access for multiple financial institutions
- Gas optimization and scalability improvements
- Integration with private or permissioned blockchain networks
- Advanced key management and recovery mechanisms

## Conclusion
This project demonstrates how blockchain and decentralized storage can be effectively used to optimize the e-KYC process. By eliminating redundant verifications and enhancing data security, the proposed system improves efficiency, transparency, and user experience in identity management systems.

