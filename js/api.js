const API_URL = 'https://26.javascript.htmlacademy.pro/kekstagram';

const request = async (url, options) => {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response;
};

const isComment = (comment) => comment && typeof comment.avatar === 'string' &&
  typeof comment.name === 'string' && typeof comment.message === 'string';

const isPhoto = (photo) => photo && typeof photo.url === 'string' &&
  typeof photo.description === 'string' && Number.isFinite(photo.likes) &&
  Array.isArray(photo.comments) && photo.comments.every(isComment);

const getPhotos = async () => {
  const response = await request(`${API_URL}/data`);
  const photos = await response.json();

  if (!Array.isArray(photos) || !photos.every(isPhoto)) {
    throw new Error('Некорректные данные галереи');
  }

  return photos;
};

const sendPhoto = (formData) => request(API_URL, { method: 'POST', body: formData });

export { getPhotos, sendPhoto };
