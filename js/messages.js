import { openDialog } from './dialog.js';

const GALLERY_ERROR_TIMEOUT = 5000;

const galleryErrorTemplateElement = document.querySelector('#data-error').content.firstElementChild;
const errorTemplateElement = document.querySelector('#error').content.firstElementChild;
const successTemplateElement = document.querySelector('#success').content.firstElementChild;

const showGalleryError = () => {
  const messageElement = galleryErrorTemplateElement.cloneNode(true);
  document.body.append(messageElement);
  setTimeout(() => messageElement.remove(), GALLERY_ERROR_TIMEOUT);
};

const showUploadMessage = (templateElement) => {
  const messageElement = templateElement.cloneNode(true);
  const buttonElement = messageElement.querySelector('button');

  const onMessageClick = (evt) => {
    if (evt.target === messageElement) {
      buttonElement.click();
    }
  };

  const onMessageClose = () => {
    messageElement.removeEventListener('click', onMessageClick);
    messageElement.remove();
  };

  messageElement.addEventListener('click', onMessageClick);
  document.body.append(messageElement);
  openDialog(messageElement, buttonElement, onMessageClose);
};

const showUploadError = () => showUploadMessage(errorTemplateElement);
const showUploadSuccess = () => showUploadMessage(successTemplateElement);

export { showGalleryError, showUploadError, showUploadSuccess };
