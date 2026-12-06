const MIN_SCALE = 25;
const MAX_SCALE = 100;
const SCALE_STEP = 25;

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const preview = document.querySelector('.img-upload__preview img');
const defaultPreview = preview.getAttribute('src');
const scaleInput = document.querySelector('.scale__control--value');
const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const effects = document.querySelector('.img-upload__effects');
const effectPreviews = effects.querySelectorAll('.effects__preview');
const level = document.querySelector('.img-upload__effect-level');
const levelInput = level.querySelector('.effect-level__value');
const sliderElement = level.querySelector('.effect-level__slider');
let previewUrl;

const setScale = (scale) => {
  scaleInput.value = `${scale}%`;
  preview.style.transform = `scale(${scale / 100})`;
};

const changeScale = (step) => {
  const scale = parseInt(scaleInput.value, 10) + step;
  setScale(Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale)));
};

scaleSmaller.addEventListener('click', () => changeScale(-SCALE_STEP));
scaleBigger.addEventListener('click', () => changeScale(SCALE_STEP));

const slider = noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
  handleAttributes: [{ 'aria-label': 'Интенсивность эффекта' }],
});

slider.on('update', ([value]) => {
  const effect = EFFECTS[effects.querySelector('.effects__radio:checked').value];

  if (effect) {
    const intensity = Number(value);
    levelInput.value = intensity;
    preview.style.filter = `${effect.filter}(${intensity}${effect.unit})`;
  }
});

const setEffect = (name) => {
  const effect = EFFECTS[name];
  level.classList.toggle('hidden', !effect);

  if (effect) {
    const { min, max, step } = effect;
    slider.updateOptions({ range: { min, max }, step, start: max });
  } else {
    preview.style.filter = '';
    levelInput.value = '';
  }
};

effects.addEventListener('change', (evt) => {
  setEffect(evt.target.value);
});

const setImagePreview = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }
  previewUrl = URL.createObjectURL(file);
  preview.src = previewUrl;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.backgroundImage = `url("${previewUrl}")`;
  });
  return preview.decode();
};

const resetImageEditor = () => {
  setScale(MAX_SCALE);
  setEffect('none');
  preview.src = defaultPreview;
  effectPreviews.forEach((effectPreview) => effectPreview.style.removeProperty('background-image'));
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = undefined;
  }
};

export { resetImageEditor, setImagePreview };
