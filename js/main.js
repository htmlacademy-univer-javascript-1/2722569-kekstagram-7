import { getPhotos } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { initFilters } from './filters.js';
import { showGalleryError } from './messages.js';
import './upload-form.js';

getPhotos()
  .then((photos) => {
    const render = (filteredPhotos) => renderThumbnails(filteredPhotos, openBigPicture);
    render(photos);
    initFilters(photos, render);
  })
  .catch(showGalleryError);
