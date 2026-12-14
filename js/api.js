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

const isComment = (comment) => comment && typeof comment.avatar === 'string' &&
  typeof comment.name === 'string' && typeof comment.message === 'string';

const isPhoto = (photo) => photo && Number.isInteger(photo.id) && typeof photo.url === 'string' &&
  typeof photo.description === 'string' && Number.isFinite(photo.likes) &&
  Array.isArray(photo.comments) && photo.comments.every(isComment);

const getPhotos = async (apiUrl) => {
  const photos = await request(`${apiUrl}/data`, { method: 'GET' });

  if (!Array.isArray(photos) || !photos.every(isPhoto)) {
    throw new Error('Некорректные данные галереи');
  }

  return photos;
};

const sendPhoto = (apiUrl, formData, controller) =>
  request(apiUrl, { method: 'POST', body: formData }, controller);

export { getPhotos, sendPhoto };
