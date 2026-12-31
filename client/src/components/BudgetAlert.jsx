import { useState } from 'react';

const BudgetAlert = ({ budget, monthlyRevenue, spent, onBudgetChange, loading }) => {
  const [localBudget, setLocalBudget] = useState(budget || 0);
  const [localRevenue, setLocalRevenue] = useState(monthlyRevenue || 0);

  const remaining = Math.max(localBudget - spent, 0);
  const warning = localBudget > 0 && spent >= localBudget * 0.9;

  const handleSave = () => {
    onBudgetChange(Number(localBudget || 0), Number(localRevenue || 0));
  };

  return (
    <section className="card budget-card">
      <div className="section-heading">
        <h3>Budget</h3>
      </div>

      <label className="budget-input">
        Monthly Revenue
        <input
          type="number"
          min="0"
          step="100"
          value={localRevenue}
          onChange={(event) => setLocalRevenue(Number(event.target.value || 0))}
        />
      </label>

      <label className="budget-input">
        Monthly Budget
        <input
          type="number"
          min="0"
          step="100"
          value={localBudget}
          onChange={(event) => setLocalBudget(Number(event.target.value || 0))}
        />
      </label>

      <button className="primary-btn save-budget-btn" type="button" disabled={loading} onClick={handleSave}>
        Save Budget
      </button>

      <div className="budget-row">
        <span>Monthly Revenue</span>
        <strong>₹{localRevenue.toLocaleString()}</strong>
      </div>
      <div className="budget-row">
        <span>Monthly Budget</span>
        <strong>₹{localBudget.toLocaleString()}</strong>
      </div>
      <div className="budget-row">
        <span>Amount Spent</span>
        <strong>₹{spent.toLocaleString()}</strong>
      </div>
      <div className="budget-row">
        <span>Remaining</span>
        <strong>₹{remaining.toLocaleString()}</strong>
      </div>

      {warning ? (
        <div className="warning-box">⚠️ Spending has reached 90% of your monthly budget.</div>
      ) : (
        <div className="success-box">Budget is under control.</div>
      )}
    </section>
  );
};

export default BudgetAlert;
