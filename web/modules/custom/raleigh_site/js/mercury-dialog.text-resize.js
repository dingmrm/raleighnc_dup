/**
 * COR-141: Prevent dialog resizing when switching between text input formats.
 *
 * This script ensures that open mercury-dialogs maintain their width when
 * switching between text input formats. This is necessary because the
 * CKEditor5 and native <textarea> elements have different intrinsic widths.
 */
(function () {

  /**
   * MercuryDialog open handler.
   * Sets up a click hanler on each text input select element within the dialog.
   *
   * @param {Event} event
   */
  function onMercuryDialogOpen(event) {
    const mercuryDialog = event.target;

    // Ignore dialogs that are docked or not resizable.
    if (mercuryDialog.getAttribute('dock') !== 'none' || !mercuryDialog.resizable) {
      return;
    }

    // Add a click handler to each text input select element that will explicitly
    // set the dialog width to its current width to prevent it from resizing when
    // switching inputs.
    mercuryDialog.querySelectorAll('.form-item--editor-format select').forEach((select) => {
      select.addEventListener('click', () => {

        // Find the <dialog> element within the shadow DOM
        const dialogElement = mercuryDialog.shadowRoot.querySelector('dialog');

        if (dialogElement && !dialogElement.style.width) {
          // Calculate the current width of the <dialog> element.
          const dialogWidth = dialogElement.getBoundingClientRect().width;

          // Set the calculated width as an inline style attribute on the <dialog>.
          dialogElement.style.width = `${dialogWidth}px`;
        }
      });
    });

  }

  // Create a Mutation Observer to add watch for any <mercury-dialog> elements
  // added to the document.
  const observer = new MutationObserver((mutationsList) => {
    mutationsList.forEach((mutation) => {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof Element && node.nodeName.toLowerCase() === 'mercury-dialog') {
            node.addEventListener('open', onMercuryDialogOpen);
          }
        });
      }
    });
  });

  // Start observing changes in the document's child nodes
  observer.observe(document.body, { childList: true, subtree: true });
})();
