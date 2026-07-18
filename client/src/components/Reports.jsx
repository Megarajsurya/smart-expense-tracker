const Reports = () => {
  return (
    <section className="card reports-card">
      <div className="section-heading">
        <h3>Monthly Reports</h3>
      </div>

      <div className="reports-grid">
        <div className="report-box">
          <p>January</p>
          <strong>Income: ₹24,500</strong>
        </div>
        <div className="report-box">
          <p>February</p>
          <strong>Expenses: ₹18,400</strong>
        </div>
        <div className="report-box">
          <p>March</p>
          <strong>Balance: ₹6,100</strong>
        </div>
      </div>
    </section>
  );
};

export default Reports;
