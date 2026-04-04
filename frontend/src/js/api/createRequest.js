const createRequest = async (options = {}) => {
  const { method = 'GET', url, data = null } = options;

  const config = {
    method,
    headers: {},
  };

  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    config.headers['Content-Type'] = 'application/json';
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const text = await response.text();
    
    if (!text) {
      return null;
    }

    try {
      return JSON.parse(text);
    } catch (e) {
      return text;
    }
  } catch (error) {
    throw error;
  }

};

export default createRequest;
