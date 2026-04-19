// ============================================================
// main.js — Hot Topics
// AJAX content loader following assignment coding guidelines
// ============================================================

// GET THE REFERENCES
const container = document.getElementById('main-content');
const links     = document.querySelectorAll('.nav-link');
let   url       = 'partials/home.html';

// CREATE THE FUNCTION THAT WILL LOAD THE REQUESTED PARTIAL
/*
  IMPORTANT NOTES:
  loadContent RUNS EVERY TIME A LINK IS CLICKED.
  loadContent REQUIRES THE INPUT. THIS INPUT IS
  THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK.
  EVERY TIME A LINK IS CLICKED, urlFeed WILL GET
  THE UPDATED PATH TO THE REQUESTED CONTENT.
*/
const loadContent = (urlFeed) => {
  // Show loading indicator
  container.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Loading...</div>';

  // RUN THE fetch(urlFeed).then().then().catch()
  fetch(urlFeed)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      return response.text();
    })
    .then(html => {
      container.innerHTML = html;
    })
    .catch(error => {
      container.innerHTML = `
        <div class="loading">
          <p><i class="fas fa-exclamation-triangle"></i> 
          Could not load content. Please try again.</p>
          <p style="font-size:0.85em; margin-top:0.5rem; opacity:0.7;">${error.message}</p>
        </div>
      `;
      console.error('loadContent error:', error);
    });
};
// CLOSE YOUR FUNCTION loadContent HERE

// CALL loadContent WITH THE CURRENT VALUE OF url
loadContent(url);

// CREATE THE FUNCTION THAT WILL SELECT A PARTIAL:
const selectContent = (event) => {
  // PREVENT DEFAULT BEHAVIOUR OF A LINK TAG
  event.preventDefault();

  // GET THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK
  const urlFeed = event.currentTarget.getAttribute('href');

  // Update active state on nav links
  links.forEach(link => link.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // CALL THE FUNCTION loadContent PROVIDING THE href
  // VALUE OF THE CLICKED LINK AS THE VALUE FOR THE PARAMETER
  // OF loadContent FUNCTION.
  loadContent(urlFeed);
};
// CLOSE YOUR FUNCTION selectContent HERE

// REGISTER links FOR CLICK EVENT WITH selectContent AS EVENT HANDLER!
links.forEach(link => link.addEventListener('click', selectContent));
