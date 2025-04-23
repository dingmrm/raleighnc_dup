/**
 * @file
 * Components - Calendar
 */

class Calendar {
  constructor(calendar, options = {}) {
    // Define default options
    const defaultOptions = {
      calendarSizeLarge: 1024,
      calendarSizeMedium: 706,
      overflowLarge: 5,
      overflowMedium: 0,
      overflowMobile: 0,
    }

    // Construct variables
    this.calendar = calendar;
    this.state = 'desktop';
    this.options = Object.assign({}, defaultOptions, options);
    this.days = this.calendar.querySelectorAll('.calendar-view-day');
    this.previousWidth = null; // To track previous width and avoid redundant updates

    // Instantly run any methods
    this.initializeResizeObserver();
    this.performUpdates();
    this.adjustTimes();
  }

  /**
   * Initializes a ResizeObserver to monitor the size changes of the calendar element.
   * The ResizeObserver will trigger a callback function for handling resize events.
   *
   * @return {void} Does not return a value.
   */
  initializeResizeObserver() {
    if (!this.calendar) {
      console.error('Calendar element not found');
      return;
    }

    // Create the ResizeObserver
    this.resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        this.handleResize(entry);
      }
    });

    // Start observing the calendar element
    this.resizeObserver.observe(this.calendar);
  }

  /**
   * Handles the resize event and updates the state based on the width of the observed element.
   * This method ensures the layout is updated only when the state changes and avoids redundant
   * updates if the width remains the same.
   *
   * @param {ResizeObserverEntry} entry The resize observer entry which contains the content rectangle dimensions of the observed element.
   * @return {void} Does not return a value.
   */
  handleResize(entry) {
    const { width } = entry.contentRect;

    // Prevent redundant updates if width hasn't changed
    if (this.previousWidth === width) {
      return;
    }

    // Update the state based on width
    const previousState = this.state;

    if (width > this.options.calendarSizeLarge) {
      this.state = 'desktop';
    } else if (width > this.options.calendarSizeMedium) {
      this.state = 'tablet';
    } else {
      this.state = 'mobile';
    }

    // Only make layout changes when state has changed
    if (previousState !== this.state) {
      this.performUpdates(); // Handle layout updates or re-rendering
      this.adjustDaysDate(this.days);
    }
  }

  /**
   * Adjusts the layout of calendar events based on the current state of the application.
   * The update is performed using requestAnimationFrame to ensure it is executed safely and efficiently
   * within the browser's rendering cycle.
   *
   * @return {void} No return value.
   */
  performUpdates() {
    // Use requestAnimationFrame to defer layout updates safely
    requestAnimationFrame(() => {
      switch (this.state) {
        case 'desktop':
          this.adjustEventsOverflow(this.days, this.options.overflowLarge);
          break;
        case 'tablet':
          this.adjustEventsOverflow(this.days, this.options.overflowMedium);
          break;
        case 'mobile':
          this.adjustEventsOverflow(this.days, this.options.overflowMobile);
          break;
        default:
          break;
      }
    });
  }

  /**
   * Adjusts the display of calendar events to address overflow based on a set limit.
   * Excess rows beyond the specified overflow limit are hidden, and an overflow button is added to indicate hidden events.
   *
   * @param {NodeList} days - A collection of day elements in the calendar containing events and rows.
   * @param {number} overflowLimit - The maximum number of rows to display before applying the overflow handling logic.
   * @return {void} - This method does not return a value.
   */
  adjustEventsOverflow(days, overflowLimit) {
    days.forEach((day, dayIndex) => {
      const rows = day.querySelectorAll('.calendar-view-day__row');
      const existingTrigger = day.querySelector('.calendar-view-day__modal-trigger');
      const dayDate = day.querySelector('.calendar-view-day__number');
      const dayDateNumber = dayDate.getAttribute('datetime');
      const formattedDate = this.formatDate(dayDateNumber, 'long');

      rows.forEach((row) => {
        row.classList.remove('calendar-view-day__row--overflow');
      });

      if (existingTrigger) {
        existingTrigger.remove();
      }

      if (rows.length <= overflowLimit) {
        return;
      }

      // Logic to handle rows overflow
      const exceededRows = Array.from(rows).slice(overflowLimit);
      const overflowButton = this.createOverflowButton(exceededRows.length, formattedDate);

      // Safely attach new elements
      day.appendChild(overflowButton);

      // Safely remove excess rows
      exceededRows.forEach((row) => {
        row.classList.add('calendar-view-day__row--overflow');
      });
    });
  }

  /**
   * Adjusts the display of dates for the given array of day elements.
   * Each day element is formatted based on the current state of the application.
   *
   * @param {NodeList} days - A collection of DOM elements representing days in the calendar.
   * Each element is expected to have a child element with a class 'calendar-view-day__number'.
   * This method modifies the innerHTML of the child element based on formatting logic.
   * @return {void} This method does not return a value, it directly updates the DOM elements in the provided array.
   */
  adjustDaysDate(days) {
    days.forEach((day) => {
      const dayDate = day.querySelector('.calendar-view-day__number');
      const dayDateNumber = dayDate.getAttribute('datetime');
      let formattedDate = '';

      if (this.state === 'mobile') {
        formattedDate = this.formatDate(dayDateNumber, 'long');
      } else {
        formattedDate = this.formatDate(dayDateNumber, 'number-only');
      }

      dayDate.innerHTML = formattedDate;
    });
  }

  /**
   * Creates an overflow button element that triggers a modal with additional event details.
   *
   * @param {number} count - The number of additional events to display.
   * @param {string} date - The date associated with the overflow button.
   * @return {HTMLElement} - The created overflow button element.
   */
  createOverflowButton(count, date) {
    const overflowButton = document.createElement('button');
    overflowButton.setAttribute('data-micromodal-trigger', 'modal-calendar');
    overflowButton.setAttribute('class', 'calendar-view-day__modal-trigger c-modal__trigger');
    overflowButton.setAttribute('data-date', date);
    overflowButton.addEventListener('click', this.translateContent.bind(this));
    overflowButton.addEventListener('keydown', this.translateContent.bind(this));

    if (this.state === 'mobile') {
      overflowButton.innerHTML = `<span class="text">View</span> <span class="count">${count}</span> <span class="text">events</span>`;
    } else  {
      overflowButton.innerHTML = `<span class="count">+${count}</span> <span class="text">more events</span>`;
    }

    return overflowButton;
  }

  /**
   * Handles the translation of content from the calendar view day to a modal.
   * This method prevents the default action, gathers overflow rows from a
   * calendar day, and updates the modal with the selected content.
   *
   * @param {Event} event - The event object triggered by the user action.
   * @return {void} This method does not return a value. It updates the DOM directly.
   */
  translateContent(event) {
    event.preventDefault();

    const overflowRows = event.target.closest('.calendar-view-day').querySelectorAll('.calendar-view-day__row--overflow');
    const modalHeading = document.querySelector('#modal-calendar .c-modal__heading');
    const modalContent = document.querySelector('#modal-calendar .c-modal__content ul.calendar-view-day__rows');

    modalHeading.innerHTML = '';
    modalContent.innerHTML = '';

    modalHeading.innerHTML = event.currentTarget.getAttribute('data-date');

    overflowRows.forEach((row) => {
      const clonedRow = row.cloneNode(true);
      modalContent.appendChild(clonedRow);
    });

    MicroModal.show('modal-calendar');
  }

  /**
   * Formats a date string to a specified format.
   * The format can be one of the following:
   * - long: Long format with day of week, month, and year.
   * - day-only: Short format with day of week.
   * - number-only: Short format with day of month.
   *
   * @param date
   * @param format
   * @returns {string}
   */
  formatDate(date, format = 'long') {
    const dayDateTime = new Date(date.replace('EDT', 'T') + '-04:00');

    if (format === 'long') {
      return dayDateTime.toLocaleDateString('en-US', {
        timeZone: 'America/New_York',
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
    }

    if (format === 'day-only') {
      return dayDateTime.toLocaleDateString('en-US', {
        timeZone: 'America/New_York',
        weekday: 'long',
      });
    }

    if (format === 'number-only') {
      return dayDateTime.toLocaleDateString('en-US', {
        timeZone: 'America/New_York',
        day: 'numeric',
      });
    }
  }

  /**
   * Adjusts the time format within elements of a calendar view. Specifically,
   * it modifies the times in the calendar rows by replacing "AM" with "a.m.",
   * "PM" with "p.m.", and removes ":00" from the time strings.
   *
   * @return {void} This method does not return any value.
   */
  adjustTimes() {
    this.days.forEach((day) => {
      const rows = day.querySelectorAll('.calendar-view-day__row');

      rows.forEach((row) => {
        const rowTime = row.querySelectorAll('time');

        rowTime.forEach((time) => {
          time.innerHTML = time.innerHTML
            .replace('AM', 'a.m.')
            .replace('PM', 'p.m.')
            .replace(':00', '')
          ;
        });
      });
    });
  }
}


// Drupal Attach
((Drupal, once) => {
  Drupal.behaviors.cityOfRaleighCalendar = {
    attach(context) {
      const calendars = once('cityOfRaleighCalendar', '.c-calendar', context);
      calendars.forEach(calendar => { new Calendar(calendar) });
    },
  };
})(Drupal, once);
