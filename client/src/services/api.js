import { request } from './http';
export const getTransactions = () => request('/api/transactions');
export const createTransaction = payload => request('/api/transactions', { method: 'POST', body: JSON.stringify(payload) });
export const deleteTransaction = id => request('/api/transactions/' + encodeURIComponent(id), { method: 'DELETE' });
