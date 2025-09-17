import { useState } from "react";

const MAX_TITLE = 50;

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const remaining = MAX_TITLE - title.length;

  function handleTitleChange(e) {
    const value = e.target.value;
    // Limit menggunakan state (BUKAN atribut maxlength)
    if (value.length <= MAX_TITLE) {
      setTitle(value);
    } else {
      // Safety: hard cap
      setTitle(value.slice(0, MAX_TITLE));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle || !trimmedBody) {
      alert("Judul dan isi catatan tidak boleh kosong.");
      return;
    }

    const newNote = {
      id: +new Date(), // unik dengan timestamp
      title: trimmedTitle,
      body: trimmedBody,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    onAdd(newNote);
    setTitle("");
    setBody("");
  }

  return (
    <form
      className="form"
      onSubmit={handleSubmit}
      aria-label="Form tambah catatan"
    >
      <div className="limit">
        <span>Tambah Catatan</span>
        <span>Sisa karakter judul: {remaining}</span>
      </div>
      <input
        type="text"
        placeholder="Judul catatan"
        value={title}
        onChange={handleTitleChange}
        aria-label="Judul catatan"
      />
      <textarea
        placeholder="Tulis isi catatan di sini..."
        value={body}
        onChange={(e) => setBody(e.target.value)}
        aria-label="Isi catatan"
      />
      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        <button className="btn btn-accent" type="submit">
          Simpan
        </button>
      </div>
    </form>
  );
}
