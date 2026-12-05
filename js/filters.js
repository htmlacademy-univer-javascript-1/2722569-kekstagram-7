import { getRandomInteger } from './util.js';

const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;

const filters = document.querySelector('.img-filters');
const buttons = filters.querySelectorAll('.img-filters__button');

const getRandomPhotos = (photos) => {
  const shuffled = photos.slice();
  const count = Math.min(RANDOM_PHOTO_COUNT, shuffled.length);

  for (let index = 0; index < count; index++) {
    const randomIndex = getRandomInteger(index, shuffled.length - 1);
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled.slice(0, count);
};

const getDiscussedPhotos = (photos) => photos.slice().sort((first, second) => second.comments.length - first.comments.length);

const selectPhotos = {
  'filter-default': (photos) => photos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

const initFilters = (photos, render) => {
  let renderTimer;

  filters.classList.remove('img-filters--inactive');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((item) => {
        const isActive = item === button;
        item.classList.toggle('img-filters__button--active', isActive);
        item.setAttribute('aria-pressed', isActive);
      });

      clearTimeout(renderTimer);
      renderTimer = setTimeout(() => render(selectPhotos[button.id](photos)), RENDER_DELAY);
    });
  });
};

export { initFilters };
