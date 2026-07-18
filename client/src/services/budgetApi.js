const API_BASE_URL = 'http://localhost:5000/api/budget';

export const getBudgetSettings = async () => {
  const response = await fetch(API_BASE_URL, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Unable to load budget settings.');
  return data;
};

export const saveBudgetSettings = async (payload) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Unable to save budget settings.');
  return data;
};
