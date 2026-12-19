function StatusBadge({ status }) {
  const value = status || "unknown";
  return <span className={`badge badge-${value}`}>{value}</span>;
}

export default StatusBadge;
