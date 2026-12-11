
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-links">
        <a href="https://mail.google.com">Gmail</a>

        <a href="https://images.google.com">Images</a>

        <button className="apps-icon" aria-label="Google apps">
          ⠿
        </button>

        <div className="profile-icon">
          M
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
