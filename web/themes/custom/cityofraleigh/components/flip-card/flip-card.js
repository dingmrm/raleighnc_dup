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
      
      // Click events - only flip to back, don't flip back
      card.addEventListener('click', (event) => {
        event.preventDefault();
        event.stopPropagation();
        const currentState = card.getAttribute('aria-pressed') === 'true';
        
        // Only flip to back if currently showing front
        if (!currentState) {
          handleFlipCard(event, card, true, liveRegion);
        }
      });

      // Mouse leave event - flip back to front with delay to allow clicking back content
      card.addEventListener('mouseleave', (event) => {
        // Add a small delay to allow users to click links on the back
        setTimeout(() => {
          // Only flip back if mouse is still outside the card
          if (!card.matches(':hover')) {
            handleFlipCard(event, card, false, liveRegion);
          }
        }, 100);
      });

      // Prevent flipping when interacting with back content
      const backContent = card.querySelector('.c-flip-card__back');
      if (backContent) {
        backContent.addEventListener('mouseenter', (event) => {
          event.stopPropagation();
        });
        
        backContent.addEventListener('click', (event) => {
          event.stopPropagation();
        });
      }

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
          liveRegion.textContent = 'Flip card focused. Press Enter or Space to interact.';
        }
      });

      card.addEventListener('blur', (event) => {
        // Don't auto-flip on blur for click-only behavior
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