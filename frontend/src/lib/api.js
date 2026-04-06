const API_URL = process.env.REACT_APP_BACKEND_URL;

export const api = {
  get: async (path) => {
    const res = await fetch(`${API_URL}${path}`, { credentials: 'include' });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: 'Request failed' }));
      const detail = error.detail;
      let message = 'Something went wrong';
      if (typeof detail === 'string') message = detail;
      else if (Array.isArray(detail)) message = detail.map(e => e?.msg || JSON.stringify(e)).join(' ');
      else if (detail?.msg) message = detail.msg;
      throw new Error(message);
    }
    return res.json();
  },
  post: async (path, body) => {
    const res = await fetch(`${API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      const error = await res.json().catch(() => ({ detail: 'Request failed' }));
      const detail = error.detail;
      let message = 'Something went wrong';
      if (typeof detail === 'string') message = detail;
      else if (Array.isArray(detail)) message = detail.map(e => e?.msg || JSON.stringify(e)).join(' ');
      else if (detail?.msg) message = detail.msg;
      throw new Error(message);
    }
    return res.json();
  }
};
