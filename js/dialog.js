let activeDialogElement = null;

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
    if (evt.key === 'Escape') {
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
    previousFocusElement.focus();
    onClose();
  };

  closeButtonElement.addEventListener('click', onCloseButtonClick);
  document.addEventListener('keydown', onDocumentKeydown);
  dialogElement.classList.remove('hidden');
  dialogElement.scrollTop = 0;
  closeButtonElement.focus();
};

export { openDialog };
