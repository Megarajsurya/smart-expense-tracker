const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);

const formatDate = (value) => {
  if (!value) return 'Pending';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

const TransactionList = ({ transactions, onDelete }) => {
  return (
    <section className="card" id="transactions">
      <div className="section-heading">
        <h3>Recent Transactions</h3>
      </div>

      {transactions.length === 0 ? (
        <p className="empty-state">No transactions yet. Add your first entry to see it here.</p>
      ) : (
        <div className="transaction-list">
          {transactions.map((transaction) => (
            <div className="transaction-item" key={transaction._id || transaction.title + transaction.date}>
              <div>
                <p className="transaction-title">{transaction.title}</p>
                <p className="transaction-meta">{transaction.category} • {formatDate(transaction.date)}</p>
              </div>

              <div className="transaction-amount-column">
                <span className={`amount-pill ${transaction.type === 'income' ? 'income' : 'expense'}`}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(Number(transaction.amount))}
                </span>
                <button type="button" onClick={() => onDelete(transaction._id)} aria-label={'Delete ' + transaction.title}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TransactionList;
