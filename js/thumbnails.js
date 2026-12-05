const pictures = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const renderThumbnails = (photos, onPictureClick) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const { url, description, likes, comments } = photo;
    const picture = pictureTemplate.cloneNode(true);
    const image = picture.querySelector('.picture__img');
    const likesCount = picture.querySelector('.picture__likes');

    image.src = url;
    image.alt = description;
    likesCount.textContent = likes;
    picture.querySelector('.picture__comments').textContent = comments.length;

    picture.addEventListener('click', (evt) => {
      evt.preventDefault();
      picture.focus();
      onPictureClick(photo, (count) => {
        likesCount.textContent = count;
      });
    });

    fragment.append(picture);
  });

  pictures.append(fragment);
};

export { renderThumbnails };
