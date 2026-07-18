const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const SummaryCards = ({ balance, income, expenses }) => {
  const cards = [
    { label: 'Total Balance', value: formatCurrency(balance), tone: 'balance' },
    { label: 'Total Income', value: `+${formatCurrency(income)}`, tone: 'income' },
    { label: 'Total Expenses', value: `-${formatCurrency(expenses)}`, tone: 'expense' },
  ];

  return (
    <section className="summary-grid" id="dashboard">
      {cards.map((card) => (
        <article className={`summary-card ${card.tone}`} key={card.label}>
          <p>{card.label}</p>
          <h2>{card.value}</h2>
        </article>
      ))}
    </section>
  );
};

export default SummaryCards;
