
function SearchBar({ search, setSearch, onSearch }) {
  return (
    <div className="search-box">
      <span className="search-icon">⌕</span>

      <input
        type="text"
        placeholder="Search Google or type a URL"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            onSearch();
          }
        }}
      />

      <span className="mic-icon">🎙️</span>
    </div>
  );
}

export default SearchBar;
