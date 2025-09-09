/**
 * @file
 * Components - Flip Card
 */

Drupal.behaviors.cityOfRaleighFlipCard = {
  attach(context) {
    const flipCards = once('c-flip-card', context.querySelectorAll('.c-flip-card'));

    flipCards.forEach((card, index) => {
      // Ensure proper attributes
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      
      // Get the live region for announcements
      const liveRegion = card.querySelector('#flip-status');
      
      // Hover events (for mouse users)
      card.addEventListener('mouseenter', (event) => {
        handleFlipCard(event, card, true, liveRegion);
      });

      card.addEventListener('mouseleave', (event) => {
        handleFlipCard(event, card, false, liveRegion);
      });

      // Keyboard events
      card.addEventListener('keydown', (event) => {
        if ((event.code === 'Enter' || event.code === 'Space') && !event.repeat) {
          event.preventDefault();
          event.stopPropagation();
          handleFlipCard(event, card, null, liveRegion, true);
        }
      });

      // Focus events (for keyboard navigation)
      card.addEventListener('focus', (event) => {
        // Announce that the card is focused
        if (liveRegion) {
          liveRegion.textContent = 'Flip card focused. Press Enter or Space to reveal more information.';
        }
        handleFlipCard(event, card, true, liveRegion);
      });

      card.addEventListener('blur', (event) => {
        if (!card.contains(event.relatedTarget)) {
          handleFlipCard(event, card, false, liveRegion);
        }
      });
    });

    const handleFlipCard = (event, card, isFlipped = null, liveRegion, isToggle = false) => {
      if (isToggle) {
        // For keyboard activation, toggle the state
        const currentState = card.getAttribute('aria-pressed') === 'true';
        setFlipState(card, !currentState, liveRegion);
      } else if (isFlipped !== null) {
        // For hover/focus events, set the state directly
        setFlipState(card, isFlipped, liveRegion);
      }
      
      toggleSrHidden(card);
    };

    const setFlipState = (card, isFlipped, liveRegion) => {
      card.setAttribute('aria-pressed', String(isFlipped));
      
      // Announce state change to screen readers
      if (liveRegion) {
        if (isFlipped) {
          liveRegion.textContent = 'Card flipped. Additional content revealed.';
        } else {
          liveRegion.textContent = 'Card returned to front view.';
        }
      }
    };

    const toggleSrHidden = (card) => {
      const front = card.querySelector('.c-flip-card__front');
      const back = card.querySelector('.c-flip-card__back');
      const backLink = back ? back.querySelector('a') : null;
      
      const isFlipped = card.getAttribute('aria-pressed') === 'true';
      
      if (front) {
        front.setAttribute('aria-hidden', String(isFlipped));
      }
      if (back) {
        back.setAttribute('aria-hidden', String(!isFlipped));
      }
      
      // Manage focus for back content
      if (backLink) {
        if (isFlipped) {
          backLink.setAttribute('tabindex', '0');
        } else {
          backLink.setAttribute('tabindex', '-1');
        }
      }
    };
  },
};