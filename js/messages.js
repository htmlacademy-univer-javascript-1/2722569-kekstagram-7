const GALLERY_ERROR_TIMEOUT = 5000;

const showGalleryError = () => {
  const message = document.querySelector('#data-error').content.firstElementChild.cloneNode(true);
  document.body.append(message);
  setTimeout(() => message.remove(), GALLERY_ERROR_TIMEOUT);
};

const showUploadMessage = (type) => {
  const dialog = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const button = dialog.querySelector('button');
  const controller = new AbortController();

  dialog.addEventListener('click', (evt) => {
    if (evt.target === dialog || evt.target === button) {
      dialog.close();
    }
  });
  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      dialog.close();
    }
  }, { signal: controller.signal });
  dialog.addEventListener('close', () => {
    controller.abort();
    dialog.remove();
  }, { once: true });

  document.body.append(dialog);
  dialog.showModal();
};

export { showGalleryError, showUploadMessage };
