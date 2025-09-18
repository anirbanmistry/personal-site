// Theme toggle functionality
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches;

  if (savedTheme) {
    document.documentElement.classList.toggle(
      'dark',
      savedTheme === 'dark'
    );
  } else if (systemPrefersDark) {
    document.documentElement.classList.add('dark');
  }
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');

  // Update theme toggle icon
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');
  if (isDark) {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  } else {
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  }
}

// Mobile menu toggle
function toggleMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  const menuOverlay = document.getElementById('menu-overlay');
  const hamburger = document.getElementById('hamburger');

  mobileMenu.classList.toggle('translate-x-full');
  menuOverlay.classList.toggle('opacity-0');
  menuOverlay.classList.toggle('pointer-events-none');
  hamburger.classList.toggle('open');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  initTheme();

  // Set initial theme toggle icon
  const isDark = document.documentElement.classList.contains('dark');
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');
  if (isDark) {
    sunIcon.classList.remove('hidden');
    moonIcon.classList.add('hidden');
  } else {
    sunIcon.classList.add('hidden');
    moonIcon.classList.remove('hidden');
  }
});

// Theme Management
class ThemeManager {
  constructor() {
    this.init();
  }

  init() {
    this.setInitialTheme();
    this.updateThemeIcons();
    this.bindEvents();
  }

  setInitialTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else if (systemPrefersDark) {
      document.documentElement.classList.add('dark');
    }
  }

  toggle() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    this.updateThemeIcons();
  }

  updateThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    const sunIcon = document.getElementById('sun-icon');
    const moonIcon = document.getElementById('moon-icon');
    
    if (sunIcon && moonIcon) {
      sunIcon.classList.toggle('hidden', !isDark);
      moonIcon.classList.toggle('hidden', isDark);
    }
  }

  bindEvents() {
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        document.documentElement.classList.toggle('dark', e.matches);
        this.updateThemeIcons();
      }
    });
  }
}

// Mobile Menu Management
class MobileMenuManager {
  constructor() {
    this.isOpen = false;
    this.bindEvents();
  }

  toggle() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOverlay = document.getElementById('menu-overlay');
    const hamburger = document.getElementById('hamburger');

    if (!mobileMenu || !menuOverlay || !hamburger) return;

    this.isOpen = !this.isOpen;
    
    mobileMenu.classList.toggle('translate-x-full', !this.isOpen);
    menuOverlay.classList.toggle('opacity-0', !this.isOpen);
    menuOverlay.classList.toggle('pointer-events-none', !this.isOpen);
    hamburger.classList.toggle('open', this.isOpen);

    // Prevent body scroll when menu is open
    document.body.classList.toggle('overflow-hidden', this.isOpen);
  }

  close() {
    if (this.isOpen) {
      this.toggle();
    }
  }

  bindEvents() {
    // Close menu when clicking on menu links
    document.addEventListener('click', (e) => {
      const mobileMenu = document.getElementById('mobile-menu');
      if (e.target.closest('#mobile-menu a') && mobileMenu) {
        this.close();
      }
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
  }
}

// Smooth Scroll Navigation
class NavigationManager {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    // Handle navigation clicks
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        this.scrollToSection(targetId);
      }
    });

    // Update active navigation on scroll
    window.addEventListener('scroll', this.throttle(() => {
      this.updateActiveNavigation();
    }, 100));
  }

  scrollToSection(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
      const offsetTop = target.offsetTop - 80; // Account for fixed header
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  }

  updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('text-indigo-600', 'dark:text-indigo-400');
      link.classList.add('text-gray-700', 'dark:text-gray-300');
      
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.remove('text-gray-700', 'dark:text-gray-300');
        link.classList.add('text-indigo-600', 'dark:text-indigo-400');
      }
    });
  }

  throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// Form Management
class ContactFormManager {
  constructor() {
    this.bindEvents();
  }

  bindEvents() {
    const form = document.querySelector('#contact form');
    if (form) {
      form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    // Add real-time validation
    const inputs = document.querySelectorAll('#contact input, #contact textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', () => this.clearFieldError(input));
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);
    
    if (this.validateForm(data)) {
      this.submitForm(data);
    }
  }

  validateForm(data) {
    let isValid = true;
    const fields = ['name', 'email', 'subject', 'message'];
    
    fields.forEach(field => {
      const input = document.querySelector(`[name="${field}"]`);
      if (!data[field] || data[field].trim() === '') {
        this.showFieldError(input, 'This field is required');
        isValid = false;
      }
    });

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.email && !emailRegex.test(data.email)) {
      const emailInput = document.querySelector('[name="email"]');
      this.showFieldError(emailInput, 'Please enter a valid email address');
      isValid = false;
    }

    return isValid;
  }

  validateField(input) {
    const value = input.value.trim();
    const fieldName = input.name;

    if (!value) {
      this.showFieldError(input, 'This field is required');
      return false;
    }

    if (fieldName === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        this.showFieldError(input, 'Please enter a valid email address');
        return false;
      }
    }

    this.clearFieldError(input);
    return true;
  }

  showFieldError(input, message) {
    this.clearFieldError(input);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'text-red-500 text-sm mt-1 field-error';
    errorDiv.textContent = message;
    
    input.classList.add('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');
    input.parentNode.appendChild(errorDiv);
  }

  clearFieldError(input) {
    const errorDiv = input.parentNode.querySelector('.field-error');
    if (errorDiv) {
      errorDiv.remove();
    }
    
    input.classList.remove('border-red-500', 'focus:border-red-500', 'focus:ring-red-500');
  }

  async submitForm(data) {
    const button = document.querySelector('#contact button[type="submit"]');
    const originalText = button.textContent;
    
    button.textContent = 'Sending...';
    button.disabled = true;

    try {
      // Simulate form submission (replace with actual endpoint)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      this.showSuccessMessage();
      document.querySelector('#contact form').reset();
    } catch (error) {
      this.showErrorMessage('Failed to send message. Please try again.');
    } finally {
      button.textContent = originalText;
      button.disabled = false;
    }
  }

  showSuccessMessage() {
    this.showNotification('Message sent successfully!', 'success');
  }

  showErrorMessage(message) {
    this.showNotification(message, 'error');
  }

  showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full ${
      type === 'success' 
        ? 'bg-green-500 text-white' 
        : 'bg-red-500 text-white'
    }`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.classList.remove('translate-x-full');
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
      notification.classList.add('translate-x-full');
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 5000);
  }
}

// Animation and Effects Manager
class AnimationManager {
  constructor() {
    this.observeElements();
    this.addScrollEffects();
  }

  observeElements() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe sections for fade-in animations
    document.querySelectorAll('section').forEach(section => {
      observer.observe(section);
    });
  }

  addScrollEffects() {
    window.addEventListener('scroll', this.throttle(() => {
      this.updateScrollProgress();
      this.addParallaxEffect();
    }, 16));
  }

  updateScrollProgress() {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    
    // You can add a progress bar here if needed
    document.documentElement.style.setProperty('--scroll-progress', scrolled + '%');
  }

  addParallaxEffect() {
    const scrollTop = window.pageYOffset;
    const heroSection = document.getElementById('home');
    
    if (heroSection) {
      const speed = scrollTop * 0.5;
      heroSection.style.transform = `translateY(${speed}px)`;
    }
  }

  throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// Performance and Utility Manager
class UtilityManager {
  static init() {
    this.lazyLoadImages();
    this.addKeyboardNavigation();
    this.improveAccessibility();
  }

  static lazyLoadImages() {
    const images = document.querySelectorAll('img[src*="placeholder"]');
    
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          // Replace with actual image loading logic
          img.classList.add('loaded');
          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }

  static addKeyboardNavigation() {
    // Focus management for accessibility
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
      }
    });

    document.addEventListener('mousedown', () => {
      document.body.classList.remove('keyboard-navigation');
    });
  }

  static improveAccessibility() {
    // Add skip link functionality
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-indigo-600 text-white p-2 rounded z-50';
    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main landmark if not present
    const main = document.querySelector('main') || document.body;
    if (!main.id) {
      main.id = 'main';
    }
  }
}

// Global Functions (for onclick handlers)
function toggleTheme() {
  window.themeManager.toggle();
}

function toggleMobileMenu() {
  window.mobileMenuManager.toggle();
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize all managers
  window.themeManager = new ThemeManager();
  window.mobileMenuManager = new MobileMenuManager();
  window.navigationManager = new NavigationManager();
  window.contactFormManager = new ContactFormManager();
  window.animationManager = new AnimationManager();
  
  // Initialize utilities
  UtilityManager.init();

  // Add custom CSS for animations
  const style = document.createElement('style');
  style.textContent = `
    .animate-fade-in {
      animation: fadeIn 0.8s ease-out forwards;
    }
    
    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .keyboard-navigation *:focus {
      outline: 2px solid #4F46E5 !important;
      outline-offset: 2px;
    }
    
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }
    
    .focus\\:not-sr-only:focus {
      position: static;
      width: auto;
      height: auto;
      padding: 0.5rem;
      margin: 0;
      overflow: visible;
      clip: auto;
      white-space: normal;
    }
  `;
  document.head.appendChild(style);

  console.log('Portfolio initialized successfully!');
});