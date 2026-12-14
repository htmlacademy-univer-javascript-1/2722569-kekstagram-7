const RANDOM_PHOTO_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const FilterId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const buttonElements = filtersElement.querySelectorAll('.img-filters__button');
let activeButtonElement = filtersElement.querySelector(`.${ACTIVE_CLASS}`);

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();
  const count = Math.min(RANDOM_PHOTO_COUNT, shuffledPhotos.length);

  // Перемешиваем только ту часть массива, которая попадёт в выборку.
  for (let index = 0; index < count; index++) {
    const randomIndex = index + Math.floor(Math.random() * (shuffledPhotos.length - index));
    [shuffledPhotos[index], shuffledPhotos[randomIndex]] = [shuffledPhotos[randomIndex], shuffledPhotos[index]];
  }

  return shuffledPhotos.slice(0, count);
};

const selectFilter = (buttonElement) => {
  activeButtonElement.classList.remove(ACTIVE_CLASS);
  activeButtonElement.setAttribute('aria-pressed', 'false');
  buttonElement.classList.add(ACTIVE_CLASS);
  buttonElement.setAttribute('aria-pressed', 'true');
  activeButtonElement = buttonElement;
};

const focusActiveFilter = () => activeButtonElement.focus();

const initFilters = (photos, onFilterChange) => {
  const photosByFilter = {
    [FilterId.DEFAULT]: photos,
    [FilterId.DISCUSSED]: photos.slice().sort((first, second) => second.comments.length - first.comments.length),
  };
  let renderedFilterId = activeButtonElement.id;
  let renderTimer;

  const renderPhotos = () => {
    renderedFilterId = activeButtonElement.id;
    const filteredPhotos = renderedFilterId === FilterId.RANDOM
      ? getRandomPhotos(photos)
      : photosByFilter[renderedFilterId];
    onFilterChange(filteredPhotos);
  };

  const onFilterClick = (evt) => {
    const buttonElement = evt.currentTarget;
    if (activeButtonElement !== buttonElement) {
      selectFilter(buttonElement);
    }
    clearTimeout(renderTimer);
    if (renderedFilterId !== buttonElement.id || buttonElement.id === FilterId.RANDOM) {
      renderTimer = setTimeout(renderPhotos, RENDER_DELAY);
    }
  };

  buttonElements.forEach((buttonElement) => buttonElement.addEventListener('click', onFilterClick));
  filtersElement.classList.remove('img-filters--inactive');
};

export { initFilters, focusActiveFilter };
