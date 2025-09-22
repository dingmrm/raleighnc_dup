/**
 * @file
 * Components - Flip Card
 */
(function (Drupal) {
  Drupal.behaviors.cityOfRaleighFlipCard = {
    attach(context) {
      let mouseStartPos = null;
      let isDragging = false;

      const flipCards = once('c-flip-card', context.querySelectorAll('.c-flip-card'));

      /**
       * Handle pointer dragging detection.
       *
       * @param {PointerEvent} event
       */
      function onPointerMove (event) {
        if (mouseStartPos) {
          const deltaX = Math.abs(event.clientX - mouseStartPos.x);
          const deltaY = Math.abs(event.clientY - mouseStartPos.y);

          // If moved more than 5 pixels, consider it a drag
          if (deltaX > 5 || deltaY > 5) {
            isDragging = true;
          }
        }
      }

      //
      // Pointer down event to track potential dragging
      //
      document.addEventListener('pointerdown', (event) => {
        // Don't track if clicking on interactive elements
        if (event.target.closest('a, button, input, select, textarea')) {
          return;
        }

        mouseStartPos = { x: event.clientX, y: event.clientY };
        // Mouse move event to detect dragging
        document.addEventListener('pointermove', onPointerMove);
        isDragging = false;
      });

      //
      // Pointer up event to reset tracking
      //
      document.addEventListener('pointerup', (event) => {
        mouseStartPos = null;
        // Reset dragging after a short delay to allow click event to process
        setTimeout(() => {
          isDragging = false;
        }, 10);
        document.removeEventListener('pointermove', onPointerMove);
      });

      // Initialize each flip card
      flipCards.forEach((card, index) => {
        // Ensure proper attributes
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');

        // Track how the card was flipped (hover vs click)
        let flippedByClick = false;
        let touchStarted = false;
        let clickTimeout = null;
        let touchStartPos = null;

        // Touch events for mobile devices
        card.addEventListener('touchstart', (event) => {
          // Don't track if touching interactive elements
          if (event.target.closest('a, button, input, select, textarea')) {
            return;
          }

          touchStarted = true;
          isDragging = false;

          if (event.touches.length > 0) {
            touchStartPos = {
              x: event.touches[0].clientX,
              y: event.touches[0].clientY
            };
          }

          // Clear any pending click timeout
          if (clickTimeout) {
            clearTimeout(clickTimeout);
            clickTimeout = null;
          }
        }, { passive: true });

        // Touch move event to detect dragging
        card.addEventListener('touchmove', (event) => {
          if (touchStartPos && event.touches.length > 0) {
            const deltaX = Math.abs(event.touches[0].clientX - touchStartPos.x);
            const deltaY = Math.abs(event.touches[0].clientY - touchStartPos.y);

            // If moved more than 10 pixels, consider it a drag
            if (deltaX > 10 || deltaY > 10) {
              isDragging = true;
            }
          }
        }, { passive: true });

        card.addEventListener('touchend', (event) => {
          if (touchStarted && !isDragging) {
            // Don't flip if touching interactive elements
            if (event.target.closest('a, button, input, select, textarea')) {
              touchStarted = false;
              touchStartPos = null;
              return;
            }

            event.preventDefault();
            const currentState = card.getAttribute('aria-pressed') === 'true';

            // Toggle the state and mark as flipped by click
            flippedByClick = !currentState;
            handleFlipCard(card, !currentState);
          }

          touchStarted = false;
          touchStartPos = null;
          // Reset dragging after a short delay
          setTimeout(() => {
            isDragging = false;
          }, 10);
        });

        // Mouse enter event - flip to back on hover (only for non-touch devices)
        card.addEventListener('mouseenter', (event) => {
          // Ignore mouse events that are triggered by touch
          if (touchStarted || isDragging) return;

          const currentState = card.getAttribute('aria-pressed') === 'true';
          // Only flip on hover if not already flipped by click
          if (!currentState || !flippedByClick) {
            // Use a small delay to avoid conflicts with click events
            clickTimeout = setTimeout(() => {
              if (!touchStarted) {
                flippedByClick = false; // Reset click state when hover takes over
                handleFlipCard(card, true);
              }
            }, 50);
          }
        });

        // Mouse leave event - flip back to front only if flipped by hover
        card.addEventListener('mouseleave', (event) => {
          // Ignore mouse events that are triggered by touch
          if (touchStarted || isDragging) return;

          // Clear any pending hover timeout
          if (clickTimeout) {
            clearTimeout(clickTimeout);
            clickTimeout = null;
          }

          // Only flip back if it was flipped by hover (not click)
          if (!flippedByClick) {
            // Add a small delay to allow users to click links on the back
            setTimeout(() => {
              // Only flip back if mouse is still outside the card and wasn't flipped by click
              if (!card.matches(':hover') && !flippedByClick && !touchStarted) {
                handleFlipCard(card, false);
              }
            }, 100);
          }
        });

        // Click events - for desktop mouse clicks
        card.addEventListener('click', (event) => {
          // Ignore if this was triggered by touch
          if (touchStarted) return;

          // Don't flip if clicking on interactive elements
          if (event.target.closest('a, button, input, select, textarea')) {
            return; // Let the default behavior happen
          }

          // Don't flip if user was dragging (text selection)
          if (isDragging) {
            return;
          }

          event.preventDefault();
          event.stopPropagation();

          // Clear any pending hover timeout
          if (clickTimeout) {
            clearTimeout(clickTimeout);
            clickTimeout = null;
          }

          const currentState = card.getAttribute('aria-pressed') === 'true';

          // Toggle the state and mark as flipped by click
          flippedByClick = !currentState;
          handleFlipCard(card, !currentState);
        });

        // Prevent event bubbling on back content clicks but allow them to function
        const backContent = card.querySelector('.c-flip-card__back');
        if (backContent) {
          // Handle touch events on back content
          backContent.addEventListener('touchend', (event) => {
            // Allow links and interactive elements to work normally
            if (event.target.closest('a, button, input, select, textarea')) {
              return; // Let the default behavior happen
            }

            // Only flip if touching the back card area itself (not interactive elements)
            if (event.target === backContent || event.target.closest('.c-flip-card__back') === backContent) {
              event.preventDefault();
              event.stopPropagation();
              // Flip back to front and mark as click interaction
              flippedByClick = false;
              handleFlipCard(card, false);
            }
          });

          // Handle mouse clicks on back content
          backContent.addEventListener('click', (event) => {
            // Ignore if this was triggered by touch
            if (touchStarted) return;

            // Allow links and interactive elements to work normally
            if (event.target.closest('a, button, input, select, textarea')) {
              return; // Let the default behavior happen
            }

            // Only flip if clicking the back card area itself (not interactive elements)
            if (event.target === backContent || event.target.closest('.c-flip-card__back') === backContent) {
              event.preventDefault();
              event.stopPropagation();
              // Flip back to front and mark as click interaction
              flippedByClick = false;
              handleFlipCard(card, false);
            }
          });
        }

        // Keyboard events
        card.addEventListener('keydown', (event) => {
          if ((event.code === 'Enter' || event.code === 'Space') && !event.repeat) {
            // Don't flip if focus is on interactive elements - let them handle their own keyboard events
            if (document.activeElement && document.activeElement.closest('a, button, input, select, textarea')) {
              return; // Let the interactive element handle the keyboard event
            }

            // Only flip if the card itself or non-interactive content has focus
            if (event.target === card || !event.target.closest('a, button, input, select, textarea')) {
              event.preventDefault();
              event.stopPropagation();
              const currentState = card.getAttribute('aria-pressed') === 'true';
              flippedByClick = !currentState;
              handleFlipCard(card, null, true);
            }
          }
        });
      });

      const handleFlipCard = (card, isFlipped = null, isToggle = false) => {
        if (isToggle) {
          // For keyboard activation, toggle the state
          const currentState = card.getAttribute('aria-pressed') === 'true';
          setFlipState(card, !currentState);
        } else if (isFlipped !== null) {
          // For hover/focus events, set the state directly
          setFlipState(card, isFlipped);
        }

        toggleSrHidden(card);
      };

      const setFlipState = (card, isFlipped) => {
        card.setAttribute('aria-pressed', String(isFlipped));

        // Announce state change to screen readers using Drupal.announce()
        if (isFlipped) {
          Drupal.announce(Drupal.t('Card flipped. Additional content revealed.'));
        } else {
          Drupal.announce(Drupal.t('Card returned to front view.'));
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
})(Drupal);
