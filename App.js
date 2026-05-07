import { createThirdwebClient, getContract } from "thirdweb";
import { bsc } from "thirdweb/chains";
import { ConnectButton, TransactionButton, useActiveAccount, useReadContract } from "thirdweb/react";
import { ethers } from "ethers";

// 1. CONFIGURAZIONE
const CLIENT_ID = "4e589e0701b1829254c8cd4c6d0ff073"; 
const CONTRACT_ADDRESS = "0x0552e08Bc85aa8902980F9BeB7F68b8b39715350";

const client = createThirdwebClient({ clientId: CLIENT_ID });
const contract = getContract({ 
  client, 
  chain: bsc, 
  address: CONTRACT_ADDRESS 
});

export default function MyProfitApp() {
  const account = useActiveAccount();

  // 2. LETTURA DEL SALDO IN TEMPO REALE
  const { data: balance, isLoading } = useReadContract({
    contract,
    method: "function balanceOf(address) view returns (uint256)",
    params: [account?.address || ""],
  });

  return (
    <div style={{
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundColor: "#050505",
      color: "white",
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px"
    }}>
      <div style={{ 
        backgroundColor: "#111", 
        padding: "30px", 
        borderRadius: "24px", 
        textAlign: "center", 
        border: "1px solid #333",
        width: "100%",
        maxWidth: "400px" 
      }}>
        <h2 style={{ marginBottom: "10px" }}>💰 Token Dashboard</h2>
        
        <div style={{ marginBottom: "30px" }}>
          <ConnectButton client={client} theme="dark" />
        </div>

        {account ? (
          <div style={{ animation: "fadeIn 0.5s" }}>
            {/* BOX SALDO UTENTE */}
            <div style={{ 
              background: "linear-gradient(145deg, #1e1e1e, #141414)", 
              padding: "20px", 
              borderRadius: "15px", 
              marginBottom: "20px",
              border: "1px solid #444"
            }}>
              <p style={{ fontSize: "14px", color: "#888", margin: "0" }}>Il Tuo Saldo:</p>
              <h3 style={{ fontSize: "28px", margin: "10px 0", color: "#00ff88" }}>
                {isLoading ? "..." : parseFloat(ethers.utils.formatUnits(balance || 0, 18)).toFixed(2)} MPT
              </h3>
            </div>

            <p style={{ fontSize: "14px", color: "#aaa", marginBottom: "20px" }}>
              Prezzo: 0.01 BNB (+ Fee 10%)
            </p>
            
            {/* TASTO ACQUISTO */}
            <TransactionButton
              transaction={() => contract.prepare({
                function: "buyTokens",
                value: ethers.utils.parseEther("0.01"), 
              })}
              onTransactionConfirmed={() => alert("Acquisto completato! Il saldo si aggiornerà tra pochi secondi.")}
              style={{
                width: "100%",
                backgroundColor: "#0070f3",
                color: "white",
                fontWeight: "bold"
              }}
            >
              Compra Ora
            </TransactionButton>

            <button 
              onClick={() => alert("Funzione vendita in arrivo!")}
              style={{
                marginTop: "10px",
                background: "transparent",
                border: "none",
                color: "#666",
                cursor: "pointer",
                fontSize: "12px"
              }}
            >
              Hai bisogno di aiuto?
            </button>
          </div>
        ) : (
          <p style={{ color: "#666" }}>Connetti il wallet per vedere il tuo saldo e acquistare.</p>
        )}
      </div>
    </div>
  );
}
