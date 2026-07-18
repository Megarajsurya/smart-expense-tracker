const Header = ({ onExport }) => {
  return (
    <header className="header-card">
      <div>
        <p className="eyebrow">Personal Finance</p>
        <h1>Smart Expense Tracker</h1>
      </div>

      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#dashboard">Dashboard</a>
        <a href="#transactions">Transactions</a>
        <a href="#reports">Reports</a>
      </nav>

      <button className="export-btn" onClick={onExport} type="button">
        Export to PDF
      </button>
    </header>
  );
};

export default Header;
