import { request } from './http';
export const getBudgetSettings = () => request('/api/budget');
export const saveBudgetSettings = payload => request('/api/budget', { method: 'POST', body: JSON.stringify(payload) });
