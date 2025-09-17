import EmptyState from "./EmptyState.jsx";
import NoteItem from "./NoteItem.jsx";

export default function NoteList({ notes, onDelete, onToggleArchive }) {
  if (!notes || notes.length === 0) {
    return <EmptyState message="Tidak ada catatan." />;
  }

  return (
    <div className="grid">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onToggleArchive={onToggleArchive}
        />
      ))}
    </div>
  );
}
