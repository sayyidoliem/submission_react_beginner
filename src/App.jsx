import { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";
import { initialNotes } from "./data/note.js";
import "./styles.css";

export default function App() {
  // Simpan data catatan pada state (memori saja)
  const [notes, setNotes] = useState(initialNotes);
  const [keyword, setKeyword] = useState("");

  // Handler menambahkan catatan
  function handleAdd(note) {
    // Tambahkan di depan agar terlihat paling atas
    setNotes((prev) => [note, ...prev]);
  }

  // Handler hapus catatan
  function handleDelete(id) {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }

  // Handler arsip/pindahkan
  function handleToggleArchive(id) {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, archived: !n.archived } : n))
    );
  }

  // Fitur pencarian (berdasarkan judul, case-insensitive)
  const filteredNotes = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter((n) => n.title.toLowerCase().includes(q));
  }, [notes, keyword]);

  // Pisahkan aktif vs arsip
  const activeNotes = filteredNotes.filter((n) => !n.archived);
  const archivedNotes = filteredNotes.filter((n) => n.archived);

  return (
    <>
      <Header keyword={keyword} onKeywordChange={setKeyword} />

      <main className="container">
        {/* Form tambah catatan (controlled component + limit judul) */}
        <NoteForm onAdd={handleAdd} />

        {/* Daftar catatan aktif */}
        <section className="section">
          <h2>Catatan Aktif</h2>
          <NoteList
            notes={activeNotes}
            onDelete={handleDelete}
            onToggleArchive={handleToggleArchive}
          />
        </section>

        {/* Daftar arsip */}
        <section className="section">
          <h2>Arsip</h2>
          <NoteList
            notes={archivedNotes}
            onDelete={handleDelete}
            onToggleArchive={handleToggleArchive}
          />
        </section>
      </main>
    </>
  );
}
