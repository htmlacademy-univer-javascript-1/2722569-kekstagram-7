let activeDialogElement = null;

const isEditableTextField = (element) =>
  element.type === 'textarea' || (element.type === 'text' && !element.readOnly);

const keepFocus = (evt, fieldElements) => {
  const firstElement = fieldElements[0];
  const lastIndex = fieldElements.length - 1;
  const lastElement = fieldElements[lastIndex].disabled ? fieldElements[lastIndex - 1] : fieldElements[lastIndex];

  if (evt.shiftKey && evt.target === firstElement) {
    evt.preventDefault();
    lastElement.focus();
  } else if (!evt.shiftKey && evt.target === lastElement) {
    evt.preventDefault();
    firstElement.focus();
  }
};

const openDialog = (dialogElement, closeButtonElement, onClose) => {
  const previousDialogElement = activeDialogElement;
  const previousFocusElement = document.activeElement;
  const fieldElements = dialogElement.querySelectorAll('button:enabled, input:enabled:not([type="hidden"]), textarea');
  activeDialogElement = dialogElement;

  const onDocumentKeydown = (evt) => {
    if (activeDialogElement !== dialogElement) {
      return;
    }
    if (evt.key === 'Escape' && !isEditableTextField(evt.target)) {
      evt.preventDefault();
      closeButtonElement.click();
    } else if (evt.key === 'Tab') {
      keepFocus(evt, fieldElements);
    }
  };

  const onCloseButtonClick = () => {
    closeButtonElement.removeEventListener('click', onCloseButtonClick);
    document.removeEventListener('keydown', onDocumentKeydown);
    dialogElement.classList.add('hidden');
    activeDialogElement = previousDialogElement;
    document.body.classList.toggle('modal-open', Boolean(activeDialogElement));
    previousFocusElement.focus();
    onClose();
  };

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.classList.add('modal-open');
  dialogElement.classList.remove('hidden');
  dialogElement.scrollTop = 0;
  closeButtonElement.focus();
};

export { openDialog };
