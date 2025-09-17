export default function SearchBar({ keyword, onChange }) {
  return (
    <div className="searchbar" role="search">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <input
        type="text"
        placeholder="Cari judul catatan..."
        value={keyword}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Pencarian catatan"
      />
    </div>
  );
}
