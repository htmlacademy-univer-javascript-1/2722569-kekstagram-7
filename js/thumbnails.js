const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const uploadOverlay = document.querySelector('.img-upload__overlay');
const renderedPictures = new Map();

const renderThumbnails = (photos, onPictureClick) => {
  const fragment = document.createDocumentFragment();
  const isEditorOpen = !uploadOverlay.classList.contains('hidden');
  renderedPictures.forEach((picture) => picture.remove());
  renderedPictures.clear();

  photos.forEach((photo) => {
    const { url, description, likes, comments } = photo;
    const picture = pictureTemplate.cloneNode(true);
    const image = picture.querySelector('.picture__img');
    const likesCount = picture.querySelector('.picture__likes');

    picture.inert = isEditorOpen;
    image.src = url;
    image.alt = description;
    likesCount.textContent = likes;
    picture.querySelector('.picture__comments').textContent = comments.length;

    picture.addEventListener('click', (evt) => {
      evt.preventDefault();
      picture.focus();
      onPictureClick(photo, (count) => {
        const currentPicture = renderedPictures.get(photo);
        if (currentPicture) {
          currentPicture.querySelector('.picture__likes').textContent = count;
        }
      });
    });

    renderedPictures.set(photo, picture);
    fragment.append(picture);
  });

  pictures.append(fragment);
};

export { renderThumbnails };
