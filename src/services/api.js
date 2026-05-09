const API_BASE = 'http://127.0.0.1:8000';

const apiCall = async (url, options = {}) => {
  console.log('API:', url);
  const res = await fetch(url, {
    method: options.method || 'GET',
    headers: { 'Content-Type': 'application/json' },
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  
  if (!res.ok) {
    throw new Error(await res.text());
  }
  return await res.json();
};

export const authAPI = {
  register: (data) => apiCall(`${API_BASE}/api/auth/register`, { method: 'POST', body: data }),
  login: (data) => apiCall(`${API_BASE}/api/auth/login`, { method: 'POST', body: data })
};

export const productsAPI = {
  getAll: (category) => apiCall(`${API_BASE}/api/products${category ? `?category=${category}` : ''}`),
  create: (product) => apiCall(`${API_BASE}/api/products`, { method: 'POST', body: product }),
  delete: (id) => apiCall(`${API_BASE}/api/products/${id}`, { method: 'DELETE' })
};

export const cartAPI = {
  get: (userId) => apiCall(`${API_BASE}/api/cart/${userId}`),

  add: (userId, items) => apiCall(`${API_BASE}/api/cart`, { 
    method: 'POST', 
    body: { user_id: userId, items } 
  }),
  remove: (userId, productId) => apiCall(`${API_BASE}/api/cart/${userId}/${productId}`, { 
    method: 'DELETE' 
  }),
  updateQuantity: (userId, productId, quantity) => apiCall(
    `${API_BASE}/api/cart/${userId}/${productId}`, 
    { method: 'PUT', body: { quantity } }
  ),
  clear: (userId) => apiCall(`${API_BASE}/api/cart/${userId}`, { method: 'DELETE' })
};
