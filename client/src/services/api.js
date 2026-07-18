const API_BASE_URL = 'http://localhost:5000/api/transactions';

export const createTransaction = async (payload) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Unable to add transaction.');
  }

  return data;
};
