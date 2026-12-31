import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Charts from './components/Charts';
import BudgetAlert from './components/BudgetAlert';
import Reports from './components/Reports';
import { createTransaction, getTransactions, deleteTransaction } from './services/api';
import { getBudgetSettings, saveBudgetSettings } from './services/budgetApi';

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

function App() {
  const [transactions, setTransactions] = useState([]);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [budget, setBudget] = useState(0);
  const [monthlyRevenue, setMonthlyRevenue] = useState(0);

  const [loading, setLoading] = useState(true);
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([getTransactions(), getBudgetSettings()])
      .then(([transactionResult, budgetResult]) => {
        if (!active) return;
        setTransactions(transactionResult.data || []);
        setBudget(Number(budgetResult.data?.monthlyBudget || 0));
        setMonthlyRevenue(Number(budgetResult.data?.monthlyRevenue || 0));
        setStatus({ type: '', text: '' });
        setLoading(false);
      })
      .catch(error => {
        if (active) {
          setStatus({ type: 'error', text: error.message });
          setLoading(false);
        }
      });
    return () => { active = false; };
  }, [loadAttempt]);

  const retry = () => { setLoading(true); setLoadAttempt(n => n + 1); };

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
      return true;
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'Unable to add transaction.' });
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this transaction?')) return;
    try {
      await deleteTransaction(id);
      setTransactions(prev => prev.filter(item => item._id !== id));
      setStatus({ type: 'success', text: 'Transaction deleted.' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message });
    }
  };

  const monthKey = new Date().toISOString().slice(0, 7);
  const monthSpent = transactions.filter(item => item.type === 'expense' && String(item.date).slice(0, 7) === monthKey)
    .reduce((total, item) => total + Number(item.amount), 0);

  const handleExport = async () => {
    const pdfWindow = window.open('', '_blank', 'width=800,height=600');
    if (!pdfWindow) return;

    const income = summary.income.toLocaleString('en-IN');
    const expenses = summary.expenses.toLocaleString('en-IN');
    const balance = summary.balance.toLocaleString('en-IN');

    const rows = transactions
      .map((item) => `<tr><td>${escapeHtml(item.title)}</td><td>${escapeHtml(item.category)}</td><td>${escapeHtml(item.type)}</td><td>${Number(item.amount).toLocaleString('en-IN')}</td></tr>`)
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
    try {
      await saveBudgetSettings({ monthlyRevenue: nextRevenue, monthlyBudget: nextBudget });
      setBudget(nextBudget);
      setMonthlyRevenue(nextRevenue);
      setStatus({ type: 'success', text: 'Budget settings saved.' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message || 'Unable to save budget settings.' });
    }
  };

  return (
    <div className="app-shell">
      <Header onExport={handleExport} />
      <p className="empty-state" style={{ padding: "0 12px" }}>Private browser demo: your entries remain in this browser. Clearing site data loses access. Do not enter sensitive financial information.</p>
      {loading ? <p role="status">Connecting to the backend…</p> : null}
      {status.type === "error" ? <button type="button" className="primary-btn" onClick={retry}>Retry connection</button> : null}

      <main className="dashboard-grid">
        <SummaryCards balance={summary.balance} income={summary.income} expenses={summary.expenses} />

        <div className="content-grid">
          <div className="left-column">
            <TransactionForm onSubmit={handleSubmit} status={status} loading={loading} />
            <BudgetAlert
              key={`${budget}-${monthlyRevenue}`}
              budget={budget}
              monthlyRevenue={monthlyRevenue}
              spent={monthSpent}
              loading={loading}
              onBudgetChange={(nextBudget, nextRevenue) => handleBudgetChange(nextBudget, nextRevenue)}
            />
          </div>

          <div className="right-column">
            <TransactionList transactions={transactions} onDelete={handleDelete} />
            <Charts transactions={transactions} summary={summary} />
            <Reports transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
