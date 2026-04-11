// SIMPLE POPUP CONTROLLER: open modal by ID, close with overlay or close button
  // No dynamic generation, just pure HTML modals + JS toggles
  
  // Get all card elements
  const cards = document.querySelectorAll('.case-card');
  // Get all modal overlays
  const modals = document.querySelectorAll('.modal-overlay');
  
  // Function to close all modals
  function closeAllModals() {
    modals.forEach(modal => {
      modal.classList.remove('active');
    });
  }
  
  // Function to open specific modal by ID
  function openModalById(modalId) {
    closeAllModals();
    const targetModal = document.getElementById(modalId);
    if (targetModal) {
      targetModal.classList.add('active');
    }
  }
  
  // Add click event to each card - read data-modal attribute (contains popup id)
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const modalId = card.getAttribute('data-modal');
      if (modalId) {
        openModalById(modalId);
      }
    });
  });
  
  // Add close functionality to all close buttons and overlay clicks
  modals.forEach(modal => {
    // Close button inside each modal
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        modal.classList.remove('active');
      });
    }
    
    // Click on overlay background closes modal
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
  
  // Optional: ESC key closes any open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-overlay.active');
      if (activeModal) {
        activeModal.classList.remove('active');
      }
    }
  });
//animated
AOS.init();


