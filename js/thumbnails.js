import { openBigPicture } from './big-picture.js';

const galleryElement = document.querySelector('.pictures__list');
const thumbnailTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const thumbnails = {};

const createThumbnail = (photo) => {
  const thumbnailElement = thumbnailTemplateElement.cloneNode(true);
  const imageElement = thumbnailElement.querySelector('.picture__img');
  const likesElement = thumbnailElement.querySelector('.picture__likes');

  photo.isLiked = false;
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  likesElement.textContent = photo.likes;
  thumbnailElement.querySelector('.picture__comments').textContent = photo.comments.length;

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

const renderThumbnails = (photos) => {
  const fragment = document.createDocumentFragment();
  galleryElement.textContent = '';

  photos.forEach((photo) => {
    if (!thumbnails[photo.id]) {
      thumbnails[photo.id] = createThumbnail(photo);
    }
    fragment.append(thumbnails[photo.id]);
  });

  galleryElement.append(fragment);
};

export { renderThumbnails };
