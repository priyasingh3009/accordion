document.addEventListener('DOMContentLoaded', () => {
  const globalToggle = document.getElementById('globalToggle');
  const sectionToggles = document.querySelectorAll('.sections');
  const sectionContents = document.querySelectorAll('.section');

  // Function to toggle all sections
  globalToggle.addEventListener('click', () => {
      const allExpanded = Array.from(sectionContents).every(content => content.style.display === 'block');
      sectionContents.forEach(content => {
          content.style.display = allExpanded ? 'none' : 'block';
      });
      sectionToggles.forEach(toggle => {
          toggle.classList.toggle('active', !allExpanded);
      });
  });
});
var acc = document.getElementsByClassName("sections");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    /* Toggle between adding and removing the "active" class,
    to highlight the button that controls the panel */
    this.classList.toggle("active");

    / Toggle between hiding and showing the active panel /
    var section = this.nextElementSibling;
    if (section.style.display === "block") {
      section.style.display = "none";
    } else {
      section.style.display = "block";
    }
  });
}

