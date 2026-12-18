import { openBigPicture } from './big-picture.js';
import { renderPhotoDetails } from './photo.js';

const galleryElement = document.querySelector('.pictures__list');
const thumbnailTemplateElement = document.querySelector('#picture').content.querySelector('.picture');

const createThumbnail = (photoData) => {
  const photo = { ...photoData, isLiked: false };
  const thumbnailElement = thumbnailTemplateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');
  const commentCountElement = thumbnailElement.querySelector('.picture__comments');
  const likesElement = thumbnailElement.querySelector('.picture__likes');

  renderPhotoDetails(photo, imageElement, commentCountElement);
  likesElement.textContent = photo.likes;

  const onLikesChange = (count) => {
    likesElement.textContent = count;
  };

  const onThumbnailClick = (evt) => {
    evt.preventDefault();
    thumbnailElement.focus();
    openBigPicture(photo, onLikesChange);
  };

  thumbnailElement.addEventListener('click', onThumbnailClick);
  return thumbnailElement;
};

const initThumbnails = (photos) => {
  const thumbnails = new Map(photos.map((photo) => [photo.id, createThumbnail(photo)]));

  const renderThumbnails = (visiblePhotos) => {
    const fragment = document.createDocumentFragment();
    galleryElement.textContent = '';
    visiblePhotos.forEach(({ id }) => fragment.append(thumbnails.get(id)));
    galleryElement.append(fragment);
  };

  renderThumbnails(photos);
  return renderThumbnails;
};

export { initThumbnails };
