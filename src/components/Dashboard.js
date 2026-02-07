import { useState } from "react";
import WalletConnect from "./WalletConnect";
import AdminPanel from "./AdminPanel";
import UserPanel from "./UserPanel";
import "bootstrap/dist/css/bootstrap.min.css";

function Dashboard() {
    const [role, setRole] = useState(null);
    const [walletAddress, setWalletAddress] = useState(null);

    return (
        <div className="container text-center mt-5">
            <h1 className="mb-4">e-KYC Blockchain System</h1>

            {/* Step 1: Choose Role */}
            {!role && (
                <>
                    <button className="btn btn-primary m-2" onClick={() => setRole("admin")}>
                        Admin Login
                    </button>
                    <button className="btn btn-success m-2" onClick={() => setRole("user")}>
                        User Login
                    </button>
                </>
            )}

            {/* Step 2: Connect Wallet after selecting role */}
            {role && !walletAddress && <WalletConnect setWalletAddress={setWalletAddress} />}

            {/* Step 3: Show respective dashboard */}
            {role === "admin" && walletAddress && <AdminPanel walletAddress={walletAddress} />}
            {role === "user" && walletAddress && <UserPanel walletAddress={walletAddress} />}

        </div>
    );
}

export default Dashboard;
