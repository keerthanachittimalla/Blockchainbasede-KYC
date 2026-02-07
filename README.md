# Blockchain-Based e-KYC System

## Overview
This project implements a **decentralized e-KYC system** using **Ethereum blockchain** and **IPFS** to reduce redundancy in traditional KYC processes. Users authenticate using **MetaMask**, encrypt their KYC data using **AES**, and store the encrypted data on **IPFS (Pinata)**. The IPFS CID is stored on an **Ethereum smart contract**, ensuring immutability, transparency, and user-controlled access.

## Problem Statement
Traditional KYC systems require repeated identity verification across institutions, leading to inefficiency and poor user experience. This project uses **Distributed Ledger Technology (DLT)** to create a single, verified, and reusable KYC record.

## Tech Stack
- Ethereum & Solidity  
- IPFS (Pinata)  
- MetaMask  
- React.js  
- Remix IDE  
- AES Encryption

## Workflow
1. MetaMask-based user authentication  
2. AES encryption of KYC data  
3. IPFS storage via Pinata  
4. CID stored on Ethereum smart contract  
5. Admin verification and approval

