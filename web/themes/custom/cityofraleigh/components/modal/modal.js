/**
 * @file
 * Components - Modal
 */

Drupal.behaviors.cityOfRaleighModal = {
  attach(context) {
    const modalTriggers = once('city-of-raleigh-modal-trigger', context.querySelectorAll('.c-modal__trigger'));
    const modals = once('city-of-raleigh-modal', context.querySelectorAll('.c-modal'));

    MicroModal.init();

    modalTriggers.forEach((trigger) => {
      trigger.addEventListener('click', openModal);
      trigger.addEventListener('keydown', openModal);
    });

    modals.forEach((modal) => {
      const pageWrapper = document.querySelector('.site');
      const modalID = modal.getAttribute('id');
      let modalIDs = [];

      if (!modalIDs.includes(modalID)) {
        modalIDs.push(modalID)
        pageWrapper.appendChild(modal)
      } else {
        modal.remove()
      }
    });

    const openModal = (event) => {
      event.preventDefault();
      const modalID = event.currentTarget.getAttribute('data-micromodal-trigger');
      const modal = document.querySelector(`#${modalID}`);
      MicroModal.show(modal);
    }
  },
};
