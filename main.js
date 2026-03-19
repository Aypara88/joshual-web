// SecureFlow AI - Main JavaScript

// Mobile Menu Toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobileMenu');
  mobileMenu.classList.toggle('active');
  document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

// Mobile Dropdown Toggle
function toggleMobileDropdown(e) {
  e.preventDefault();
  const dropdown = e.currentTarget.nextElementSibling;
  dropdown.classList.toggle('active');
  const arrow = e.currentTarget.querySelector('span');
  if (arrow) {
    arrow.textContent = dropdown.classList.contains('active') ? '▲' : '▼';
  }
}

// Navbar Scroll Effect
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Smooth Scroll for Anchor Links
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// Intersection Observer for Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });
}

// Modal Functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Accordion Toggle
function toggleAccordion(header) {
  const item = header.parentElement;
  const allItems = item.parentElement.querySelectorAll('.accordion-item');
  
  allItems.forEach(acc => {
    if (acc !== item) {
      acc.classList.remove('active');
    }
  });
  
  item.classList.toggle('active');
}

// Tab Switching
function switchTab(tabId, btn) {
  // Hide all tab contents
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  // Remove active class from all tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show selected tab content
  const selectedContent = document.getElementById(tabId);
  if (selectedContent) {
    selectedContent.classList.add('active');
  }
  
  // Add active class to clicked button
  if (btn) {
    btn.classList.add('active');
  }
}

// ROI Calculator Functions
function updateCalculator() {
  const employees = document.getElementById('employeeRange');
  if (!employees) return;
  
  const value = employees.value;
  const display = document.getElementById('employeeValue');
  if (display) {
    display.textContent = value + ' Staff';
  }
  
  // Calculate derived values
  const automationPercent = Math.min(47 + (value / 100), 65);
  const savings = Math.round(value * 933);
  const timeReclaimed = Math.round(value * 27.5);
  
  const autoPercentEl = document.getElementById('automationPercent');
  const savingsEl = document.getElementById('savingsValue');
  const timeEl = document.getElementById('timeReclaimed');
  
  if (autoPercentEl) autoPercentEl.textContent = Math.round(automationPercent) + '%';
  if (savingsEl) savingsEl.textContent = '$' + savings.toLocaleString();
  if (timeEl) timeEl.textContent = timeReclaimed.toLocaleString() + ' hrs';
}

// Calendar Functions
function selectBudget(option) {
  document.querySelectorAll('.budget-option').forEach(o => o.classList.remove('active'));
  option.classList.add('active');
}

function selectDate(day) {
  document.querySelectorAll('.calendar-day').forEach(d => {
    if (!d.classList.contains('empty')) {
      d.classList.remove('active');
    }
  });
  day.classList.add('active');
}

function selectTime(slot) {
  document.querySelectorAll('.time-slot').forEach(s => s.classList.remove('active'));
  slot.classList.add('active');
}

function confirmMeeting() {
  alert('Meeting confirmed! You will receive a confirmation email shortly.');
}

// Form Submission
function handleSubmit(e) {
  e.preventDefault();
  alert('Thank you for your submission! We will contact you within 4 business hours.');
  e.target.reset();
}

// Close modal on overlay click
function initModalClose() {
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

// Close modal on Escape key
function initEscapeKey() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(modal => {
        modal.classList.remove('active');
      });
      document.body.style.overflow = '';
    }
  });
}

// Initialize all functions on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initNavbarScroll();
  initSmoothScroll();
  initScrollAnimations();
  initModalClose();
  initEscapeKey();
  
  // Initialize revenue option selection
  document.querySelectorAll('.revenue-option').forEach(option => {
    option.addEventListener('click', function() {
      document.querySelectorAll('.revenue-option').forEach(o => o.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

// Revenue option selection (for pages without inline onclick)
document.querySelectorAll('.revenue-option').forEach(option => {
  option.addEventListener('click', function() {
    document.querySelectorAll('.revenue-option').forEach(o => o.classList.remove('active'));
    this.classList.add('active');
  });
});
