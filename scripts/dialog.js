const dialog = document.querySelector('.dialog');
const saveButton = document.querySelector('.footer__save-button');

// Закрывается диалог без JS: кнопка внутри формы с method="dialog"
saveButton.addEventListener('click', () => dialog.showModal());
