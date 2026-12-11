
function SearchButtons({ onSearch, onLucky }) {
  return (
    <div className="search-buttons">
      <button onClick={onSearch}>
        Google Search
      </button>

      <button onClick={onLucky}>
        I'm Feeling Lucky
      </button>
    </div>
  );
}

export default SearchButtons;
