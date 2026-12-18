const renderPhotoDetails = ({ url, description, comments }, imageElement, commentCountElement) => {
  imageElement.src = url;
  imageElement.alt = description;
  commentCountElement.textContent = comments.length;
};

export { renderPhotoDetails };
