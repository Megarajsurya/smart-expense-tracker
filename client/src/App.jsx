import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Charts from './components/Charts';
import BudgetAlert from './components/BudgetAlert';
import Reports from './components/Reports';
import { createTransaction } from './services/api';
import { getBudgetSettings, saveBudgetSettings } from './services/budgetApi';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [budget, setBudget] = useState(50000);
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);

  useEffect(() => {
    const loadBudget = async () => {
      try {
        const result = await getBudgetSettings();
        if (result?.data) {
          setBudget(Number(result.data.monthlyBudget || 0));
          setMonthlyRevenue(Number(result.data.monthlyRevenue || 0));
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadBudget();
  }, []);

  const summary = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'income')
      .reduce((total, item) => total + Number(item.amount), 0);

    const expenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((total, item) => total + Number(item.amount), 0);

    return {
      income,
      expenses,
      balance: income - expenses,
    };
  }, [transactions]);

  const handleSubmit = async (payload) => {
    try {
      const response = await createTransaction(payload);
      const newTransaction = response.data;
      setTransactions((prev) => [newTransaction, ...prev]);
      setStatus({ type: 'success', text: response.message || 'Transaction added successfully.' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'Unable to add transaction.' });
    }
  };

  const handleExport = async () => {
    const pdfWindow = window.open('', '_blank', 'width=800,height=600');
    if (!pdfWindow) return;

    const income = summary.income.toLocaleString('en-IN');
    const expenses = summary.expenses.toLocaleString('en-IN');
    const balance = summary.balance.toLocaleString('en-IN');

    const rows = transactions
      .slice(0, 8)
      .map((item) => `<tr><td>${item.title}</td><td>${item.category}</td><td>${item.type}</td><td>${Number(item.amount).toLocaleString('en-IN')}</td></tr>`)
      .join('');

    pdfWindow.document.write(`
      <html>
        <head><title>Expense Report</title></head>
        <body style="font-family: Arial; padding: 24px;">
          <h1>Smart Expense Tracker Report</h1>
          <p><strong>Monthly Revenue:</strong> ₹${Number(monthlyRevenue).toLocaleString('en-IN')}</p>
          <p><strong>Monthly Budget:</strong> ₹${Number(budget).toLocaleString('en-IN')}</p>
          <p><strong>Total Income:</strong> ₹${income}</p>
          <p><strong>Total Expenses:</strong> ₹${expenses}</p>
          <p><strong>Net Balance:</strong> ₹${balance}</p>
          <table style="width:100%; border-collapse: collapse; margin-top: 16px;">
            <thead><tr><th style="border:1px solid #ddd; padding:8px; text-align:left;">Title</th><th style="border:1px solid #ddd; padding:8px; text-align:left;">Category</th><th style="border:1px solid #ddd; padding:8px; text-align:left;">Type</th><th style="border:1px solid #ddd; padding:8px; text-align:left;">Amount</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </body>
      </html>
    `);
    pdfWindow.document.close();
    pdfWindow.print();
    setStatus({ type: 'success', text: 'PDF preview opened. Use your browser print dialog to save it as PDF.' });
  };

  const handleBudgetChange = async (nextBudget, nextRevenue) => {
    setBudget(nextBudget);
    setMonthlyRevenue(nextRevenue);
    try {
      await saveBudgetSettings({ monthlyRevenue: nextRevenue, monthlyBudget: nextBudget });
      setStatus({ type: 'success', text: 'Budget settings saved.' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'Unable to save budget settings.' });
    }
  };

  return (
    <div className="app-shell">
      <Header onExport={handleExport} />

      <main className="dashboard-grid">
        <SummaryCards balance={summary.balance} income={summary.income} expenses={summary.expenses} />

        <div className="content-grid">
          <div className="left-column">
            <TransactionForm onSubmit={handleSubmit} status={status} />
            <BudgetAlert
              budget={budget}
              monthlyRevenue={monthlyRevenue}
              spent={summary.expenses}
              onBudgetChange={(nextBudget, nextRevenue) => handleBudgetChange(nextBudget, nextRevenue)}
            />
          </div>

          <div className="right-column">
            <TransactionList transactions={transactions} />
            <Charts />
            <Reports />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
