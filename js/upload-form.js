import { sendPhoto } from './api.js';
import { openDialog } from './dialog.js';
import { getHashtags, initValidation } from './form-validation.js';
import { initImageEditor, resetImageEditor } from './image-editor.js';
import { showUploadError, showUploadSuccess } from './messages.js';

const editorElement = document.querySelector('.img-upload__overlay');
const textContainerElement = editorElement.querySelector('.img-upload__text');
const closeButtonElement = editorElement.querySelector('#upload-cancel');
const submitButtonElement = editorElement.querySelector('#upload-submit');
let uploadController = null;

const submitPhoto = async (url, formData) => {
  formData.set('hashtags', getHashtags(formData.get('hashtags')).join(' '));

  const controller = new AbortController();
  uploadController = controller;
  try {
    await sendPhoto(url, formData, controller);
  } catch (err) {
    // При отмене пользователь уже закрыл редактор.
    if (uploadController === controller) {
      uploadController = null;
      submitButtonElement.disabled = false;
      submitButtonElement.focus();
      showUploadError();
    }
    return;
  }

  uploadController = null;
  closeButtonElement.click();
  showUploadSuccess();
};

const onTextFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

const onPreviewError = () => {
  closeButtonElement.click();
  showUploadError();
};

const createSubmitHandlers = (formElement, validation) => {
  let isPreviewReady = false;
  let pendingData = null;

  // Пользователь может нажать «Опубликовать» до загрузки изображения.
  const onPreviewLoad = () => {
    isPreviewReady = true;
    if (pendingData) {
      submitPhoto(formElement.action, pendingData);
      pendingData = null;
    }
  };

  const onFormSubmit = (evt) => {
    evt.preventDefault();
    if (submitButtonElement.disabled || !validation.validate()) {
      return;
    }

    submitButtonElement.disabled = true;
    const formData = new FormData(formElement);
    if (isPreviewReady) {
      submitPhoto(formElement.action, formData);
    } else {
      pendingData = formData;
    }
  };

  return { onPreviewLoad, onFormSubmit };
};

const openEditor = (formElement, validation, file) => {
  const { onPreviewLoad, onFormSubmit } = createSubmitHandlers(formElement, validation);

  const onEditorClose = () => {
    if (uploadController) {
      uploadController.abort();
      uploadController = null;
    }
    textContainerElement.removeEventListener('input', validation.onFieldInput);
    textContainerElement.removeEventListener('keydown', onTextFieldKeydown);
    formElement.removeEventListener('submit', onFormSubmit);
    document.body.classList.remove('modal-open');
    formElement.reset();
    validation.reset();
    resetImageEditor(onPreviewLoad, onPreviewError);
    submitButtonElement.disabled = false;
    formElement.elements.filename.focus();
  };

  document.body.classList.add('modal-open');
  openDialog(editorElement, closeButtonElement, onEditorClose);
  initImageEditor(file, onPreviewLoad, onPreviewError);
  textContainerElement.addEventListener('input', validation.onFieldInput);
  textContainerElement.addEventListener('keydown', onTextFieldKeydown);
  formElement.addEventListener('submit', onFormSubmit);
};

const initUploadForm = (formElement) => {
  const fileInputElement = formElement.elements.filename;
  const validation = initValidation(formElement);

  const onFileInputChange = () => {
    const [file] = fileInputElement.files;
    if (file) {
      openEditor(formElement, validation, file);
    }
  };

  fileInputElement.addEventListener('change', onFileInputChange);
};

export { initUploadForm };
