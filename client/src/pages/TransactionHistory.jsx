
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLedgerHistory } from "../services/ledgerService";

function TransactionHistory() {
  const navigate = useNavigate();

  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getLedgerHistory();

      setTransactions(data.transactions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  if (loading) {
    return <h2>Loading transaction history...</h2>;
  }

  return (
    <div className="dashboard-container">
      <h1>Transaction History</h1>

      {error && <p className="error-message">{error}</p>}

      {transactions.length === 0 ? (
        <div className="dashboard-card">
          <h2>No Transactions Yet</h2>
          <p>Your transaction history is empty.</p>
        </div>
      ) : (
        <div className="skills-grid">
          {transactions.map((transaction) => (
            <div
              className="dashboard-card"
              key={transaction._id}
            >
              <h2>
                {transaction.type === "signup"
                  ? "Signup Bonus"
                  : "Session Transaction"}
              </h2>

              <p>
                <strong>Hours:</strong> {transaction.hours}
              </p>

              <p>
                <strong>Type:</strong> {transaction.type}
              </p>

              <p>
                <strong>From:</strong>{" "}
                {transaction.from?.name || "System"}
              </p>

              <p>
                <strong>To:</strong>{" "}
                {transaction.to?.name || "Not available"}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {transaction.createdAt
                  ? new Date(
                      transaction.createdAt
                    ).toLocaleString()
                  : "Not available"}
              </p>
            </div>
          ))}
        </div>
      )}

      <button onClick={() => navigate("/dashboard")}>
        Back to Dashboard
      </button>
    </div>
  );
}

export default TransactionHistory;
