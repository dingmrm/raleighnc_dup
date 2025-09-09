/**
 * @file
 * Components - Flip Card
 */

Drupal.behaviors.cityOfRaleighFlipCard = {
  attach(context) {
    const flipCards = once('c-flip-card', context.querySelectorAll('.c-flip-card'));

    flipCards.forEach((card) => {
      card.addEventListener('mouseenter', (event) => {
        handleFlipCard(event, card, true);
      });

      card.addEventListener('mouseleave', (event) => {
        handleFlipCard(event, card, false);
      });

      card.addEventListener('keydown', (event) => {
        if ((event.code === 'Enter' || event.code === 'Space') && !event.repeat) {
          event.preventDefault();
          handleFlipCard(event, card);
        }
      });
    });

    const handleFlipCard = (event, card, isHovered = null) => {
      if (isHovered !== null) {
        // For hover events, set the state directly
        setFlipState(card, isHovered);
      } else {
        // For keyboard events, toggle the state
        toggleFlip(card);
      }
      toggleSrHidden(card);
    };

    // Function that sets the flip state directly
    const setFlipState = (card, isFlipped) => {
      card.setAttribute('aria-pressed', String(isFlipped));
    };

    // Function that toggles the expanded state (for keyboard interaction)
    const toggleFlip = (card) => {
      const isPressed = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!isPressed));
    };

    // Function that toggles the aria-hidden state and removes the tabindex on the link
    const toggleSrHidden = (card) => {
      const front = card.querySelector('.c-flip-card__front');
      const back = card.querySelector('.c-flip-card__back');
      const linkRemove = card.querySelector('a');
      
      const isSRHidden = card.getAttribute('aria-pressed') === 'true';
      
      if (front) {
        front.setAttribute('aria-hidden', String(isSRHidden));
      }
      if (back) {
        back.setAttribute('aria-hidden', String(!isSRHidden));
      }
      if (linkRemove) {
        if (linkRemove.getAttribute("tabindex") == 0) {
          linkRemove.setAttribute("tabindex", "-1");
        } else {
          linkRemove.setAttribute('tabindex', '0');
        }
      }
    };
  },
};