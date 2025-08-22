console.log('SDG site initial scaffold loaded');

// Mobile menu toggle functionality
function toggleMobileMenu() {
  const navMenu = document.getElementById('main-nav-menu');
  const menuBtn = document.getElementById('mobile-menu-btn');
  
  if (navMenu && menuBtn) {
    navMenu.classList.toggle('active');
    // Change hamburger to X when open
    menuBtn.innerHTML = navMenu.classList.contains('active') ? '✕' : '☰';
  }
}

// Close mobile menu when clicking on a link
document.addEventListener('DOMContentLoaded', function() {
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      const navMenu = document.getElementById('main-nav-menu');
      const menuBtn = document.getElementById('mobile-menu-btn');
      
      if (navMenu && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        if (menuBtn) {
          menuBtn.innerHTML = '☰';
        }
      }
    });
  });
  
  // Close mobile menu when clicking outside
  document.addEventListener('click', function(event) {
    const navMenu = document.getElementById('main-nav-menu');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const nav = document.querySelector('.main-nav');
    
    if (navMenu && menuBtn && nav && !nav.contains(event.target)) {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        menuBtn.innerHTML = '☰';
      }
    }
  });
  
  // Initialize Back to Top Button
  initBackToTopButton();
});

// Back to Top Button functionality
function initBackToTopButton() {
  // Create back to top button if it doesn't exist
  let backToTopBtn = document.getElementById('backToTop');
  
  if (!backToTopBtn) {
    backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'backToTop';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.title = 'Back to Top';
    backToTopBtn.innerHTML = '↑';
    document.body.appendChild(backToTopBtn);
    
    console.log('Back to top button created successfully');
  }
  
  // Show/hide button based on scroll position
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });
  
  // Smooth scroll to top when button is clicked
  backToTopBtn.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
    console.log('Scrolling to top');
  });
}
