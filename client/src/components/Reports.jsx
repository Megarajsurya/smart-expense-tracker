const money = n => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
const Reports = ({ transactions }) => {
  const months = new Map();
  for (const item of transactions) {
    const date = new Date(item.date);
    if (!Number.isFinite(date.getTime())) continue;
    const key = date.toISOString().slice(0, 7);
    const entry = months.get(key) || { income: 0, expense: 0 };
    entry[item.type] += Number(item.amount);
    months.set(key, entry);
  }
  const recent = [...months.entries()].sort(([a], [b]) => b.localeCompare(a));
  return (
    <section className="card reports-card">
      <div className="section-heading"><h3>Monthly Reports</h3></div>
      {recent.length === 0 ? <p className="empty-state">Add a transaction to see monthly reports.</p> : (
        <div className="reports-grid">
          {recent.map(([month, entry]) => (
            <div className="report-box" key={month}>
              <p>{new Date(month + '-01T00:00:00Z').toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' })}</p>
              <p><strong>Income: {money(entry.income)}</strong></p>
              <p>Expenses: {money(entry.expense)}</p>
              <p>Balance: {money(entry.income - entry.expense)}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
export default Reports;
