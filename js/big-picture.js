import { openDialog } from './dialog.js';
import { focusActiveFilter } from './filters.js';

const COMMENTS_PER_PAGE = 5;

const pictureElement = document.querySelector('.big-picture');
const imageElement = pictureElement.querySelector('.big-picture__img img');
const captionElement = pictureElement.querySelector('.social__caption');
const likesButtonElement = pictureElement.querySelector('.likes-count');
const totalCountElement = pictureElement.querySelector('.comments-count');
const counterElement = pictureElement.querySelector('.social__comment-count');
const shownCountElement = counterElement.querySelector('.social__comment-shown-count');
const loaderButtonElement = pictureElement.querySelector('.comments-loader');
const commentsListElement = pictureElement.querySelector('.social__comments');
const closeButtonElement = pictureElement.querySelector('#picture-cancel');
const commentTemplateElement = document.querySelector('#comment').content.querySelector('.social__comment');

const createComment = ({ avatar, name, message }) => {
  const commentElement = commentTemplateElement.cloneNode(true);
  const avatarElement = commentElement.querySelector('.social__picture');

  avatarElement.src = avatar;
  avatarElement.alt = name;
  commentElement.querySelector('.social__text').textContent = message;
  return commentElement;
};

const showMoreComments = (comments) => {
  const start = commentsListElement.childElementCount;
  const nextComments = comments.slice(start, start + COMMENTS_PER_PAGE);
  const fragment = document.createDocumentFragment();
  nextComments.forEach((comment) => fragment.append(createComment(comment)));
  commentsListElement.append(fragment);

  const shownCount = start + nextComments.length;
  const isComplete = shownCount === comments.length;
  shownCountElement.textContent = shownCount;
  if (isComplete && document.activeElement === loaderButtonElement) {
    counterElement.focus({ preventScroll: true });
  }
  loaderButtonElement.classList.toggle('hidden', isComplete);
};

const renderLikes = (photo) => {
  const isLiked = photo.isLiked;
  const count = isLiked ? photo.likes + 1 : photo.likes;
  likesButtonElement.textContent = count;
  likesButtonElement.classList.toggle('likes-count--active', isLiked);
  likesButtonElement.setAttribute('aria-pressed', isLiked);
  return count;
};

const renderPhoto = (photo) => {
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  captionElement.textContent = photo.description;
  totalCountElement.textContent = photo.comments.length;
  commentsListElement.textContent = '';
  showMoreComments(photo.comments);
  renderLikes(photo);
};

const openBigPicture = (photo, onLikesChange) => {
  const thumbnailElement = document.activeElement;
  const onLikesButtonClick = () => {
    photo.isLiked = !photo.isLiked;
    onLikesChange(renderLikes(photo));
  };

  const onLoaderButtonClick = () => showMoreComments(photo.comments);

  const onPictureClose = () => {
    likesButtonElement.removeEventListener('click', onLikesButtonClick);
    loaderButtonElement.removeEventListener('click', onLoaderButtonClick);
    document.body.classList.remove('modal-open');
    if (!document.body.contains(thumbnailElement)) {
      focusActiveFilter();
    }
  };

  renderPhoto(photo);
  document.body.classList.add('modal-open');
  openDialog(pictureElement, closeButtonElement, onPictureClose);
  likesButtonElement.addEventListener('click', onLikesButtonClick);
  loaderButtonElement.addEventListener('click', onLoaderButtonClick);
};

export { openBigPicture };
