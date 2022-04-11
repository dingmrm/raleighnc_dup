(function ($, A11yDialog) {
  $(document).ready(function () {
    var triggerEl = document.getElementById('c-translation__button');
    var dialogEl = document.getElementById('c-footer__translation');
    var dialog = new A11yDialog(dialogEl);
    dialog.on('show', function (dialogEl, triggerEl) {
    });
  });
}(jQuery, A11yDialog));
