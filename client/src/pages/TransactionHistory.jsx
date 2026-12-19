
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getLedgerHistory } from "../services/ledgerService";

import Icon from "../components/Icon";
import Loader from "../components/Loader";
import { getUserIdFromToken } from "../utils/auth";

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
    return <Loader text="Loading transaction history..." />;
  }

  const currentUserId = getUserIdFromToken();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="page-eyebrow">Account</p>
          <h1 className="page-title">Transaction History</h1>
          <p className="page-subtitle">Every hour you have received or spent, recorded in the ledger.</p>
        </div>
      </header>

      {error && <div className="alert alert-error">{error}</div>}

      {transactions.length === 0 ? (
        <div className="card empty-state">
          <span className="empty-icon"><Icon name="clock" size={24} /></span>
          <h3>No transactions yet</h3>
          <p>Your transaction history is empty.</p>
          <button className="btn btn-primary" onClick={() => navigate("/dashboard")}>
            Back to Dashboard
          </button>
        </div>
      ) : (
        <div className="card txn-list">
          {transactions.map((transaction) => {
            const isSignup = transaction.type === "signup";
            const received = String(transaction.to?._id) === String(currentUserId);

            return (
              <div className="txn-row" key={transaction._id}>
                <span className={`txn-icon ${isSignup ? "signup" : "session"}`}>
                  <Icon name={isSignup ? "gift" : "swap"} size={20} />
                </span>

                <div>
                  <div className="txn-title">
                    {isSignup
                      ? "Signup Bonus"
                      : transaction.request?.offer?.title || "Session Transaction"}
                  </div>
                  <div className="txn-sub">
                    <span>{transaction.from?.name || "System"}</span>
                    <Icon name="arrowRight" size={13} />
                    <span>{transaction.to?.name || "Not available"}</span>
                    <span className="chip">{transaction.type}</span>
                  </div>
                </div>

                <div className="txn-amount">
                  <div
                    className="txn-hours"
                    style={{ color: received ? "var(--success)" : "var(--danger)" }}
                  >
                    {received ? "+" : "−"}
                    {transaction.hours} {transaction.hours === 1 ? "hr" : "hrs"}
                  </div>
                  <div className="txn-date">
                    {transaction.createdAt
                      ? new Date(transaction.createdAt).toLocaleString()
                      : "Not available"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TransactionHistory;
