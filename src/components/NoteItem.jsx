function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString("id-ID", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return iso;
  }
}

export default function NoteItem({ note, onDelete, onToggleArchive }) {
  const { id, title, body, createdAt, archived } = note;

  return (
    <article className="card" aria-label={`Catatan: ${title}`}>
      <h3>{title}</h3>
      <div className="date">{formatDate(createdAt)}</div>
      <div className="body">{body}</div>

      <div className="actions">
        <button
          className="btn btn-blue"
          onClick={() => onToggleArchive(id)}
          aria-label={archived ? "Pindahkan dari arsip" : "Arsipkan"}
        >
          {archived ? "Pindahkan" : "Arsipkan"}
        </button>
        <button
          className="btn btn-danger"
          onClick={() => onDelete(id)}
          aria-label="Hapus catatan"
        >
          Hapus
        </button>
      </div>
    </article>
  );
}
