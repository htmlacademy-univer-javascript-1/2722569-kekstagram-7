const GALLERY_ERROR_TIMEOUT = 5000;

const showGalleryError = () => {
  const message = document.querySelector('#data-error').content.firstElementChild.cloneNode(true);
  document.body.append(message);
  setTimeout(() => message.remove(), GALLERY_ERROR_TIMEOUT);
};

const showUploadMessage = (type) => {
  const dialog = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const button = dialog.querySelector('button');

  dialog.addEventListener('click', (evt) => {
    if (evt.target === dialog || evt.target === button) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => dialog.remove(), { once: true });

  document.body.append(dialog);
  dialog.showModal();
};

export { showGalleryError, showUploadMessage };
