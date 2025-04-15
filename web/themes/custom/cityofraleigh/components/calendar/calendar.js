/**
 * @file
 * Components - Calendar
 */

class Calendar {
  constructor(calendar, options = {}) {
    // Define default options
    const defaultOptions = {
      calendarSizeLarge: 1024,
      calendarSizeMedium: 768,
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
  }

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
    }
  }

  performUpdates() {
    console.log(`Resizing calendar to state: ${this.state}`);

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

  adjustEventsOverflow(days, overflowLimit) {
    days.forEach((day, dayIndex) => {
      const rows = day.querySelectorAll('.calendar-view-day__row');
      const existingTrigger = day.querySelector('.calendar-view-day__modal-trigger');
      const dayDateNumber = day.querySelector('.calendar-view-day__number').getAttribute('datetime');
      const dayDateTime = new Date(dayDateNumber);
      const formattedDate = dayDateTime.toLocaleDateString('en-US', {
        timeZone: 'America/New_York',
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });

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

  createOverflowButton(count, date) {
    const overflowButton = document.createElement('button');
    overflowButton.setAttribute('data-micromodal-trigger', 'modal-calendar');
    overflowButton.setAttribute('class', 'calendar-view-day__modal-trigger c-modal__trigger');
    overflowButton.setAttribute('data-date', date);
    overflowButton.innerHTML = `<span class="count">+${count}</span> <span class="text">more events</span>`;
    overflowButton.addEventListener('click', this.translateContent.bind(this));
    overflowButton.addEventListener('keydown', this.translateContent.bind(this));

    return overflowButton;
  }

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
}



((Drupal, once) => {
  Drupal.behaviors.cityOfRaleighCalendar = {
    attach(context) {
      const calendars = once('cityOfRaleighCalendar', '.c-calendar', context);
      calendars.forEach(calendar => { new Calendar(calendar) });
    },
  };
})(Drupal, once);
