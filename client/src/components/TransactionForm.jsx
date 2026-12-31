import { useState } from 'react';

const initialState = {
  title: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  description: '',
  date: new Date().toISOString().split('T')[0],
};

const categoryOptions = ['Food', 'Transport', 'Bills', 'Shopping', 'Salary', 'Health', 'Education', 'Other'];

const TransactionForm = ({ onSubmit, status, loading }) => {
  const [formData, setFormData] = useState(initialState);
  const [saving, setSaving] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const payload = {
      title: formData.title.trim(),
      amount: Number(formData.amount),
      type: formData.type,
      category: formData.category,
      description: formData.description.trim(),
      date: formData.date || new Date().toISOString(),
    };

    if (!payload.title || !payload.amount || !payload.category) {
      return;
    }

    setSaving(true);
    try {
      if (await onSubmit(payload)) setFormData({ ...initialState, date: new Date().toISOString().split('T')[0] });
    } finally { setSaving(false); }
  };

  return (
    <section className="card form-card">
      <div className="section-heading">
        <h3>Add Transaction</h3>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <label>
          Title
          <input name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Freelance Project" />
        </label>

        <label>
          Amount
          <input name="amount" type="number" min="0.01" step="0.01" value={formData.amount} onChange={handleChange} required placeholder="0" />
        </label>

        <label>
          Type
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>

        <label>
          Category
          <select name="category" value={formData.category} onChange={handleChange}>
            {categoryOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <label>
          Description
          <textarea name="description" value={formData.description} onChange={handleChange} rows="3" placeholder="Short note" />
        </label>

        <label>
          Date
          <input name="date" type="date" value={formData.date} onChange={handleChange} />
        </label>

        <button type="submit" className="primary-btn" disabled={loading || saving}>
          {saving ? 'Saving…' : 'Add Transaction'}
        </button>
      </form>

      {status?.text ? (
        <p className={`status-message ${status.type}`}>{status.text}</p>
      ) : null}
    </section>
  );
};

export default TransactionForm;
