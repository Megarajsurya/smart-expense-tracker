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

const incomeVsExpenseData = [
  { name: 'Income', value: 50000 },
  { name: 'Expense', value: 32000 },
];

const categoryData = [
  { name: 'Food', value: 12000 },
  { name: 'Bills', value: 9000 },
  { name: 'Shopping', value: 7000 },
  { name: 'Travel', value: 4000 },
];

const COLORS = ['#16a34a', '#ef4444', '#3b82f6', '#f59e0b'];

const Charts = () => {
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
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90} fill="#8884d8">
                {categoryData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
};

export default Charts;
