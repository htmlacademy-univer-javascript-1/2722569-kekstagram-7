window.checkLength = function checkLength(stroka, maxleng) {
  if (stroka.length > maxleng) {
    return false;
  }
  return true;

};

window.isPolindrom = function isPolindrom(stroka) {
  if (stroka.replaceAll(' ', '') === stroka.replaceAll(' ', '').split('').reverse().join('')) {
    return true;
  }
  return false;
};

