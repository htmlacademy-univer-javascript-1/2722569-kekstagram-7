const REQUEST_TIMEOUT = 15000;

const request = async (url, options, controller = new AbortController()) => {
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    if (options.method === 'GET') {
      return await response.json();
    }
  } finally {
    clearTimeout(timer);
  }
};

const getPhotos = (apiUrl) => request(`${apiUrl}/data`, { method: 'GET' });

const sendPhoto = (apiUrl, formData, controller) =>
  request(apiUrl, { method: 'POST', body: formData }, controller);

export { getPhotos, sendPhoto };
