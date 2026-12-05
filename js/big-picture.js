const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const image = bigPicture.querySelector('.big-picture__img img');
const caption = bigPicture.querySelector('.social__caption');
const likesButton = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentCounter = bigPicture.querySelector('.social__comment-count');
const shownCommentsCount = commentCounter.querySelector('.social__comment-shown-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentsList = bigPicture.querySelector('.social__comments');
const closeButton = bigPicture.querySelector('#picture-cancel');
const commentTemplate = document.querySelector('#comment').content.querySelector('.social__comment');
const background = document.querySelectorAll('.img-filters, .pictures, .page-footer');
const likedPhotos = new WeakSet();

const renderComments = (comments) => {
  const fragment = document.createDocumentFragment();

  comments.forEach(({ avatar, name, message }) => {
    const comment = commentTemplate.cloneNode(true);
    const avatarImage = comment.querySelector('.social__picture');

    avatarImage.src = avatar;
    avatarImage.alt = name;
    comment.querySelector('.social__text').textContent = message;
    fragment.append(comment);
  });

  commentsList.append(fragment);
};

const openBigPicture = (photo, onLikesChange) => {
  const previousFocus = document.activeElement;
  const controller = new AbortController();
  const { signal } = controller;

  const showMoreComments = () => {
    const start = commentsList.childElementCount;
    renderComments(photo.comments.slice(start, start + COMMENTS_PER_PAGE));

    const shownCount = commentsList.childElementCount;
    const allCommentsShown = shownCount === photo.comments.length;
    shownCommentsCount.textContent = shownCount;
    commentsLoader.classList.toggle('hidden', allCommentsShown);

    if (allCommentsShown && document.activeElement === commentsLoader) {
      commentCounter.focus({ preventScroll: true });
    }
  };

  const renderLikes = () => {
    const isLiked = likedPhotos.has(photo);
    likesButton.textContent = photo.likes;
    likesButton.classList.toggle('likes-count--active', isLiked);
    likesButton.setAttribute('aria-pressed', isLiked);
  };

  const close = () => {
    controller.abort();
    bigPicture.classList.add('hidden');
    document.body.classList.remove('modal-open');
    background.forEach((element) => { element.inert = false; });
    const focusTarget = previousFocus.isConnected ? previousFocus : document.querySelector('.img-filters__button--active');
    focusTarget.focus();
  };

  image.src = photo.url;
  image.alt = photo.description;
  caption.textContent = photo.description;
  commentsCount.textContent = photo.comments.length;
  commentsList.replaceChildren();
  showMoreComments();
  renderLikes();

  document.body.classList.add('modal-open');
  bigPicture.classList.remove('hidden');
  background.forEach((element) => { element.inert = true; });
  bigPicture.scrollTop = 0;
  closeButton.focus();

  likesButton.addEventListener('click', () => {
    if (likedPhotos.delete(photo)) {
      photo.likes -= 1;
    } else {
      likedPhotos.add(photo);
      photo.likes += 1;
    }

    renderLikes();
    onLikesChange(photo.likes);
  }, { signal });

  commentsLoader.addEventListener('click', showMoreComments, { signal });
  closeButton.addEventListener('click', close, { signal });
  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      close();
    }
  }, { signal });
};

export { openBigPicture };
