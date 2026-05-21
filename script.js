// =============================================
// script.js - Course Selection Portal
// Fundamentals of Web Development Assignment
// =============================================

// This variable keeps track of which card is currently selected
let currentlySelectedCard = null;

// -----------------------------------------------
// Function: selectCourse
// Called when the user clicks "Select Course"
// Parameters: name, code, instructor
// -----------------------------------------------
function selectCourse(name, code, instructor) {

  // Remove the "selected" highlight from the previously selected card (if any)
  if (currentlySelectedCard !== null) {
    currentlySelectedCard.classList.remove('selected');
  }

  // Find which card belongs to this course using the course code
  // We look for the badge inside each card and match the text
  const allCards = document.querySelectorAll('.course-card');
  allCards.forEach(function(card) {
    const badge = card.querySelector('.course-badge');
    if (badge && badge.textContent.trim() === code) {
      card.classList.add('selected');
      currentlySelectedCard = card;
    }
  });

  // Update the text content in the selected section
  document.getElementById('selected-name').textContent = '📘 ' + name;
  document.getElementById('selected-code').textContent = '🔖 Course Code: ' + code;
  document.getElementById('selected-instructor').textContent = '👨‍🏫 Instructor: ' + instructor;

  // Make the selected section visible
  const selectedSection = document.getElementById('selected-section');
  selectedSection.style.display = 'block';

  // Smoothly scroll down to the selected course display box
  selectedSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// -----------------------------------------------
// Function: clearSelection
// Resets the selection when user clicks Clear
// -----------------------------------------------
function clearSelection() {

  // Remove the green border from the currently selected card
  if (currentlySelectedCard !== null) {
    currentlySelectedCard.classList.remove('selected');
    currentlySelectedCard = null;
  }

  // Hide the selected course display section
  document.getElementById('selected-section').style.display = 'none';

  // Clear the text content just to be clean
  document.getElementById('selected-name').textContent = '';
  document.getElementById('selected-code').textContent = '';
  document.getElementById('selected-instructor').textContent = '';
}

// -----------------------------------------------
// Smooth scroll for nav links
// Handles the anchor links in the navbar
// -----------------------------------------------
document.querySelectorAll('nav a').forEach(function(link) {
  link.addEventListener('click', function(e) {
    const href = this.getAttribute('href');

    // Only handle in-page links (starting with #)
    if (href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});
