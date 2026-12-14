import { getPhotos } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { initFilters } from './filters.js';
import { showGalleryError } from './messages.js';
import { initUploadForm } from './upload-form.js';

const formElement = document.querySelector('.img-upload__form');

initUploadForm(formElement);
getPhotos(formElement.action)
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos, renderThumbnails);
  })
  .catch(showGalleryError);
