export default function EmptyState({ message = "Tidak ada catatan." }) {
  return <div className="empty">{message}</div>;
}
