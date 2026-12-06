import { resetImageEditor, setImagePreview } from './image-editor.js';
import { sendPhoto } from './api.js';
import { showUploadMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;

const form = document.querySelector('.img-upload__form');
const uploadInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const closeButton = form.querySelector('#upload-cancel');
const submitButton = form.querySelector('#upload-submit');
const hashtagsInput = form.querySelector('.text__hashtags');
const descriptionInput = form.querySelector('.text__description');
const validatedFields = [uploadInput, hashtagsInput, descriptionInput];
let closeEditor;

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
}, false);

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

[hashtagsInput, descriptionInput].forEach((field) => {
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) {
      pristine.validate(field);
    }
  });
});

const openEditor = () => {
  const controller = new AbortController();
  const { signal } = controller;
  const background = [...document.querySelectorAll('.img-filters, .img-upload__start, .page-footer')]
    .filter((element) => !element.inert);

  closeEditor = () => {
    controller.abort();
    closeEditor = null;
    overlay.classList.add('hidden');
    document.body.classList.remove('modal-open');
    background.forEach((element) => { element.inert = false; });
    document.querySelectorAll('.pictures > .picture').forEach((picture) => { picture.inert = false; });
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
  document.querySelectorAll('.pictures > .picture').forEach((picture) => { picture.inert = true; });
  overlay.scrollTop = 0;
  closeButton.focus();

  closeButton.addEventListener('click', (evt) => {
    evt.preventDefault();
    closeEditor();
  }, { signal });
  document.addEventListener('keydown', (evt) => {
    const focusedElement = document.activeElement;
    if (evt.key === 'Escape' && !submitButton.disabled && !document.querySelector('dialog[open]') &&
      focusedElement !== hashtagsInput && focusedElement !== descriptionInput) {
      evt.preventDefault();
      closeEditor();
    }
  }, { signal });
};

uploadInput.addEventListener('change', async () => {
  const [file] = uploadInput.files;

  if (closeEditor || !file) {
    return;
  }

  const isReady = await setImagePreview(file).then(() => true, () => false);

  if (uploadInput.files[0] !== file) {
    return;
  }

  if (!isReady) {
    uploadInput.value = '';
    resetImageEditor();
    showUploadMessage('error');
    return;
  }

  openEditor();
});

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();

  if (!closeEditor || submitButton.disabled) {
    return;
  }

  if (!pristine.validate(validatedFields)) {
    const invalidField = form.querySelector('[aria-invalid="true"]');
    invalidField.focus();
    if (invalidField === hashtagsInput && hashtagsInput.value === '#') {
      hashtagsInput.setSelectionRange(1, 1);
    }
    return;
  }

  const formData = new FormData(form);
  formData.set('hashtags', getHashtags(hashtagsInput.value).join(' '));
  submitButton.disabled = true;
  closeButton.disabled = true;

  const response = await sendPhoto(formData).catch(() => null);
  submitButton.disabled = false;
  closeButton.disabled = false;

  if (!response) {
    submitButton.focus();
    showUploadMessage('error');
    return;
  }

  closeEditor();
  showUploadMessage('success');
});
