import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#16a34a', '#ef4444', '#3b82f6', '#f59e0b'];

const Charts = ({ transactions, summary }) => {
  const incomeVsExpenseData = [{ name: 'Income', value: summary.income }, { name: 'Expense', value: summary.expenses }];
  const grouped = new Map();
  for (const item of transactions) {
    if (item.type === 'expense') grouped.set(item.category, (grouped.get(item.category) || 0) + Number(item.amount));
  }
  const categoryData = Array.from(grouped, ([name, value]) => ({ name, value }));
  return (
    <section className="card" id="reports">
      <div className="section-heading">
        <h3>Charts & Analytics</h3>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h4>Income vs Expense</h4>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={incomeVsExpenseData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h4>Category Spending</h4>
          {categoryData.length === 0 ? <p className="empty-state">No expenses yet.</p> : <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90} fill="#8884d8">
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>}
        </div>
      </div>
    </section>
  );
};

export default Charts;
