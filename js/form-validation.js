const MAX_HASHTAGS = 5;
const HASHTAG_PATTERN = /^#[\p{L}\p{Nd}]{1,19}$/u;
const VALIDATION_OPTIONS = {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-error',
};

const getHashtags = (value) => value.match(/\S+/g) || [];

const getHashtagError = (hashtags) => {
  if (hashtags.length > MAX_HASHTAGS) {
    return 'Можно указать не больше пяти хэш-тегов.';
  }

  const uniqueHashtags = [];
  for (const hashtag of hashtags) {
    if (!HASHTAG_PATTERN.test(hashtag)) {
      return 'Каждый хэш-тег должен начинаться с # и содержать от 1 до 19 букв или цифр после #.';
    }
    const normalizedHashtag = hashtag.toLowerCase();
    if (uniqueHashtags.includes(normalizedHashtag)) {
      return 'Хэш-теги не должны повторяться.';
    }
    uniqueHashtags.push(normalizedHashtag);
  }

  return '';
};

const addHashtagValidator = (pristine, inputElement) => {
  let hashtagError = '';

  const validateHashtags = (value) => {
    hashtagError = getHashtagError(getHashtags(value));
    return !hashtagError;
  };
  pristine.addValidator(inputElement, validateHashtags, () => hashtagError);
};

const initValidation = (formElement) => {
  const fieldElements = [formElement.elements.filename, formElement.elements.hashtags, formElement.elements.description];
  const pristine = new Pristine(formElement, { ...VALIDATION_OPTIONS }, false);
  addHashtagValidator(pristine, formElement.elements.hashtags);

  const validate = () => {
    if (pristine.validate(fieldElements)) {
      return true;
    }
    fieldElements.find((fieldElement) => fieldElement.hasAttribute('aria-invalid')).focus();
    return false;
  };

  const onFieldInput = (evt) => {
    if (evt.target.hasAttribute('aria-invalid')) {
      pristine.validate(evt.target);
    }
  };

  const reset = () => {
    pristine.reset();
    fieldElements.forEach((fieldElement) => {
      fieldElement.removeAttribute('aria-invalid');
      fieldElement.removeAttribute('aria-describedby');
    });
  };

  return { validate, onFieldInput, reset };
};

export { getHashtags, initValidation };
