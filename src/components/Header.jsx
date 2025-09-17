import SearchBar from "./SearchBar.jsx";

export default function Header({ keyword, onKeywordChange }) {
  return (
    <header className="app-header">
      <div className="container inner">
        <div className="brand">
          <div className="logo" aria-hidden="true" />
          <h1 className="title">Aplikasi Catatan</h1>
        </div>
        <SearchBar keyword={keyword} onChange={onKeywordChange} />
      </div>
    </header>
  );
}
