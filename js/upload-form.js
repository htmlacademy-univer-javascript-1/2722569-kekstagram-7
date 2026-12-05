import { resetImageEditor } from './image-editor.js';

const MAX_HASHTAGS = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const uploadInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('#upload-cancel');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const validatedFields = [uploadInput, hashtagsInput, descriptionInput];

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
});

const getHashtags = (value) => value.match(/\S+/g) || [];

const getHashtagsError = (value) => {
  const hashtags = getHashtags(value);

  if (hashtags.length > MAX_HASHTAGS) {
    return 'Можно указать не больше пяти хэш-тегов.';
  }

  if (!hashtags.every((hashtag) => HASHTAG_PATTERN.test(hashtag))) {
    return 'Каждый хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр после #.';
  }

  if (new Set(hashtags.map((hashtag) => hashtag.toLowerCase())).size !== hashtags.length) {
    return 'Хэш-теги не должны повторяться.';
  }

  return '';
};

pristine.addValidator(hashtagsInput, (value) => !getHashtagsError(value), getHashtagsError);

const openEditor = () => {
  const controller = new AbortController();
  const { signal } = controller;
  const background = [...document.querySelectorAll('.img-filters, .pictures > :not(.img-upload), .img-upload__start, .page-footer')]
    .filter((element) => !element.inert);

  const closeEditor = () => {
    controller.abort();
    overlay.classList.add('hidden');
    document.body.classList.remove('modal-open');
    background.forEach((element) => { element.inert = false; });
    form.reset();
    resetImageEditor();
    uploadInput.value = '';
    pristine.reset();
    validatedFields.forEach((field) => {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    });
    uploadInput.focus();
  };

  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  background.forEach((element) => { element.inert = true; });
  overlay.scrollTop = 0;
  closeButton.focus();

  closeButton.addEventListener('click', closeEditor, { signal });
  document.addEventListener('keydown', (evt) => {
    const focusedElement = document.activeElement;
    if (evt.key === 'Escape' && focusedElement !== hashtagsInput && focusedElement !== descriptionInput) {
      evt.preventDefault();
      closeEditor();
    }
  }, { signal });
};

uploadInput.addEventListener('change', () => {
  if (uploadInput.files.length) {
    openEditor();
  }
});

form.addEventListener('submit', (evt) => {
  if (!pristine.validate(validatedFields)) {
    evt.preventDefault();
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  hashtagsInput.value = getHashtags(hashtagsInput.value).join(' ');
});
