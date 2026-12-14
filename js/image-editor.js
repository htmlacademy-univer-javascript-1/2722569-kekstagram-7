const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;
const ORIGINAL_EFFECT = 'none';

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const previewElement = document.querySelector('.img-upload__preview img');
const defaultPreviewUrl = previewElement.src;
const scaleInputElement = document.querySelector('.scale__control--value');
const decreaseButtonElement = document.querySelector('.scale__control--smaller');
const increaseButtonElement = document.querySelector('.scale__control--bigger');
const effectsElement = document.querySelector('.img-upload__effects');
const effectPreviewElements = effectsElement.querySelectorAll('.effects__preview');
const levelElement = document.querySelector('.img-upload__effect-level');
const levelInputElement = levelElement.querySelector('.effect-level__value');
const sliderElement = levelElement.querySelector('.effect-level__slider');

const setScale = (scale) => {
  scaleInputElement.value = `${scale}%`;
  previewElement.style.transform = `scale(${scale / MAX_SCALE})`;
};

const changeScale = (step) => {
  const scale = parseInt(scaleInputElement.value, 10) + step;
  setScale(Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale)));
};

const createSlider = ({ min, max, step, filter, unit }) => {
  const slider = noUiSlider.create(sliderElement, {
    range: { min, max },
    start: max,
    step,
    connect: 'lower',
    handleAttributes: [{ 'aria-label': 'Интенсивность эффекта' }],
  });

  const onSliderUpdate = ([value]) => {
    const intensity = Number(value);
    levelInputElement.value = intensity;
    previewElement.style.filter = `${filter}(${intensity}${unit})`;
  };

  slider.on('update', onSliderUpdate);
};

const setEffect = (name) => {
  // После updateOptions в этой версии noUiSlider клавиши Home и End используют старые границы.
  if (sliderElement.noUiSlider) {
    sliderElement.noUiSlider.destroy();
  }

  const effect = EFFECTS[name];
  levelElement.classList.toggle('hidden', !effect);
  if (effect) {
    createSlider(effect);
    return;
  }
  previewElement.style.filter = '';
  levelInputElement.value = '';
};

const onDecreaseButtonClick = () => changeScale(-SCALE_STEP);
const onIncreaseButtonClick = () => changeScale(SCALE_STEP);
const onEffectsChange = (evt) => setEffect(evt.target.value);

const initImageEditor = (file, onLoad, onError) => {
  decreaseButtonElement.addEventListener('click', onDecreaseButtonClick);
  increaseButtonElement.addEventListener('click', onIncreaseButtonClick);
  effectsElement.addEventListener('change', onEffectsChange);

  previewElement.addEventListener('load', onLoad);
  previewElement.addEventListener('error', onError);
  const previewUrl = URL.createObjectURL(file);
  previewElement.src = previewUrl;
  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const resetImageEditor = (onLoad, onError) => {
  decreaseButtonElement.removeEventListener('click', onDecreaseButtonClick);
  increaseButtonElement.removeEventListener('click', onIncreaseButtonClick);
  effectsElement.removeEventListener('change', onEffectsChange);
  previewElement.removeEventListener('load', onLoad);
  previewElement.removeEventListener('error', onError);

  setScale(MAX_SCALE);
  setEffect(ORIGINAL_EFFECT);
  URL.revokeObjectURL(previewElement.src);
  previewElement.src = defaultPreviewUrl;
  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.removeProperty('background-image');
  });
};

export { initImageEditor, resetImageEditor };
