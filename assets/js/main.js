
   const searchContainer = document.querySelector(".search-container");
   const searchBar = document.querySelector(".search-input"); // Updated to select by class
   const suggestionsBox = document.createElement("div");
 
   suggestionsBox.classList.add("suggestions-box");
   searchContainer.appendChild(suggestionsBox);
 
   // ✅ Define website sections with names and IDs
   const websiteContents = [
     { name: "Home", id: "hero" },
     { name: "Contact", id: "contact" },
     { name: "About", id: "about" },
     { name: "Clients", id: "clients" },
     { name: "Objectives", id: "features" },
     { name: "Features", id: "features" },
     { name: "Services", id: "services" },
     { name: "Team", id: "team" },
     { name: "Projects", id: "projects" },
     { name: "Grid Systems", id: "grid-systems" },
     { name: "Renewable Energy", id: "renewable-energy" },
     { name: "Policies and Regulations", id: "policies-regulations" }


   ];
 
   // Expand search bar when clicked
   searchBar.addEventListener("focus", function () {
     searchContainer.classList.add("expanded");
   });
 
   // Collapse search bar when clicking outside
   document.addEventListener("click", function (event) {
     if (!searchContainer.contains(event.target)) {
       searchContainer.classList.remove("expanded");
       suggestionsBox.innerHTML = "";
     }
   });
 
   // Display suggestions based on input
   searchBar.addEventListener("input", function () {
     showSuggestions(searchBar.value);
   });
 
   function showSuggestions(query) {
     suggestionsBox.innerHTML = "";
     if (!query.trim()) return;
 
     const filtered = websiteContents.filter(content =>
       content.name.toLowerCase().includes(query.toLowerCase())
     );
 
     if (filtered.length === 0) {
       suggestionsBox.innerHTML = `<div class="no-suggestions">No results found</div>`;
       return;
     }
 
     filtered.forEach(content => addSuggestion(content));
   }
 
   function addSuggestion(content) {
     const div = document.createElement("div");
     div.classList.add("suggestion");
     div.textContent = content.name;
     div.addEventListener("click", function () {
       const targetSection = document.getElementById(content.id);
       if (targetSection) {
         targetSection.scrollIntoView({ behavior: "smooth" });
       }
       searchBar.value = ""; // Clear search input
       suggestionsBox.innerHTML = ""; // Clear suggestions
     });
     suggestionsBox.appendChild(div);
   }
 
 
 
 (function() {
   "use strict";
 
   function toggleScrolled() {
     const selectBody = document.querySelector('body');
     const selectHeader = document.querySelector('#header');
 
     // Check if the current page is index.html
     if (window.location.pathname.endsWith("index.html")) {
         if (!selectHeader.classList.contains('scroll-up-sticky') &&
             !selectHeader.classList.contains('sticky-top') &&
             !selectHeader.classList.contains('fixed-top')) return;
 
         window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
     } else {
         // Ensure navbar stays black on other pages
         selectBody.classList.add('scrolled');
     }
 }
 
 // Apply only on index.html
document.addEventListener('DOMContentLoaded', function () {
  const isIndexPage = document.body.getAttribute("data-page") === "index";

  // Apply scroll effect only on index.html
  if (isIndexPage) {
    document.addEventListener('scroll', toggleScrolled);
    window.addEventListener('load', toggleScrolled);
  }

  /**
   * Mobile nav toggle
   */
//   const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');
//   const body = document.querySelector('body');

//   function mobileNavToggle() {
//     console.log("Hamburger clicked!"); // Debugging
//     body.classList.toggle('mobile-nav-active');
//     mobileNavToggleBtn.classList.toggle('bi-list');
//     mobileNavToggleBtn.classList.toggle('bi-x');

//     // Ensure menu becomes visible immediately
//     const navMenu = document.querySelector('.navmenu');
//     if (body.classList.contains('mobile-nav-active')) {
//       navMenu.style.display = "block";
//     } else {
//       navMenu.style.display = "none";
//     }
//   }

//   if (mobileNavToggleBtn) {
//     mobileNavToggleBtn.addEventListener('click', mobileNavToggle);
//   }



//   /**
//    * Toggle mobile nav dropdowns
//    */
//   document.querySelectorAll('.navmenu .toggle-dropdown').forEach(dropdown => {
//     dropdown.addEventListener('click', function (e) {
//       e.preventDefault();
//       console.log("Dropdown clicked!"); // Debugging
//       this.parentNode.classList.toggle('active');
//       this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
//       e.stopImmediatePropagation();
//     });
//   });
});

   /**
    * Preloader
    */
   const preloader = document.querySelector('#preloader');
   if (preloader) {
     window.addEventListener('load', () => {
       preloader.remove();
     });
   }
 
   /**
    * Scroll top button
    */
   let scrollTop = document.querySelector('.scroll-top');
 
   function toggleScrollTop() {
     if (scrollTop) {
       window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
     }
   }
 
   if (scrollTop) {
     scrollTop.addEventListener('click', (e) => {
       e.preventDefault();
       window.scrollTo({
         top: 0,
         behavior: 'smooth'
       });
     });
   }
 
   window.addEventListener('load', toggleScrollTop);
   document.addEventListener('scroll', toggleScrollTop);
 
   /**
    * Animation on scroll function and init
    */
   function aosInit() {
     AOS.init({
       duration: 600,
       easing: 'ease-in-out',
       once: true,
       mirror: false
     });
   }
   window.addEventListener('load', aosInit);
 
   /**
    * Init swiper sliders
    */
   function initSwiper() {
     document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
       let config = JSON.parse(swiperElement.querySelector(".swiper-config").innerHTML.trim());
 
       if (swiperElement.classList.contains("swiper-tab")) {
         initSwiperWithCustomPagination(swiperElement, config);
       } else {
         new Swiper(swiperElement, config);
       }
     });
   }
 
   window.addEventListener("load", initSwiper);
 
   /**
    * Initiate glightbox
    */
   const glightbox = GLightbox({
     selector: '.glightbox'
   });
 
   /**
    * Init isotope layout and filters
    */
   document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
     let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
     let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
     let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';
 
     let initIsotope;
     imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
       initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
         itemSelector: '.isotope-item',
         layoutMode: layout,
         filter: filter,
         sortBy: sort
       });
     });
 
     isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
       filters.addEventListener('click', function() {
         isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
         this.classList.add('filter-active');
         initIsotope.arrange({
           filter: this.getAttribute('data-filter')
         });
         if (typeof aosInit === 'function') {
           aosInit();
         }
       }, false);
     });
   });
 
   /**
    * Initiate Pure Counter
    */
   new PureCounter();
 
   /**
    * Correct scrolling position upon page load for URLs containing hash links.
    */
   window.addEventListener('load', function() {
     if (window.location.hash && document.querySelector(window.location.hash)) {
       setTimeout(() => {
         let section = document.querySelector(window.location.hash);
         let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
         window.scrollTo({
           top: section.offsetTop - parseInt(scrollMarginTop),
           behavior: 'smooth'
         });
       }, 100);
     }
   });
 
   /**
    * Navmenu Scrollspy
    */
   let navmenulinks = document.querySelectorAll('.navmenu a');
 
   function navmenuScrollspy() {
     navmenulinks.forEach(navmenulink => {
       if (!navmenulink.hash) return;
       let section = document.querySelector(navmenulink.hash);
       if (!section) return;
       
       let position = window.scrollY + 200;
       if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
         document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
         navmenulink.classList.add('active');
       } else {
         navmenulink.classList.remove('active');
       }
     });
   }
 
   window.addEventListener('load', navmenuScrollspy);
   document.addEventListener('scroll', navmenuScrollspy);
 
 })();
 function toggleScrolled() {
   const selectBody = document.querySelector('body');
   const selectHeader = document.querySelector('#header');
 
   // Get the page type from header's data attribute
   let pageType = selectHeader.getAttribute('data-page');
 
   if (pageType === "index") {
       // Apply scroll effect only on index.html
       if (!selectHeader.classList.contains('scroll-up-sticky') &&
           !selectHeader.classList.contains('sticky-top') &&
           !selectHeader.classList.contains('fixed-top')) return;
 
       window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
   } else {
       // Ensure navbar stays black on other pages
       selectBody.classList.add('scrolled'); // Forces black navbar
   }
 }
 
 // Apply behavior on load and scroll
 document.addEventListener('scroll', toggleScrolled);
 window.addEventListener('load', toggleScrolled);
 

// Apply behavior on load and scroll
document.addEventListener('scroll', toggleScrolled);
window.addEventListener('load', toggleScrolled);
$(document).ready(function() {
  $('#solarTable').DataTable({
      "paging": true,
      "searching": true,
      "ordering": true,
      "info": false,
      "language": {
          "search": "🔍 Search:"
      }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  // Chart 1: Sector Chart
  const sectorCtx = document.getElementById('sectorChart').getContext('2d');
  new Chart(sectorCtx, {
      type: 'bar',
      data: {
          labels: ["Solar Power", "Wind Power", "Bio Energy", "Small Hydro", "Hybrid/RTC", "Large Hydro"],
          datasets: [
              {
                  label: "Installed Capacity (GW)",
                  data: [63.30, 41.93, 10.73, 4.94, 0, 46.85],
                  backgroundColor: "#4CAF50"
              },
              {
                  label: "Under Implementation (GW)",
                  data: [51.13, 12.93, 0, 0.54, 0, 14.15],
                  backgroundColor: "#2196F3"
              },
              {
                  label: "Tendered (GW)",
                  data: [20.34, 1.20, 0, 0, 11.06, 0],
                  backgroundColor: "#FFC107"
              },
              {
                  label: "Total Installed/Pipeline (GW)",
                  data: [134.77, 56.06, 10.73, 5.48, 11.06, 61.00],
                  backgroundColor: "#9C27B0"
              }
          ]
      },
      options: {
          responsive: true,
          interaction: {
              mode: null
          },
          plugins: {
              tooltip: {
                  enabled: false
              },
              legend: {
                  display: true,
                  position: 'top'
              }
          },
          animation: false,
          scales: {
              y: {
                  beginAtZero: true,
                  title: {
                      display: true,
                      text: 'Capacity (GW)'
                  }
              },
              x: {
                  title: {
                      display: true,
                      text: 'Energy Sector'
                  }
              }
          }
      }
  });

  // Chart 2: Solar Table Chart
  const labels = [];
  const data = [];
  document.querySelectorAll("#solarTable tbody tr").forEach(row => {
      const state = row.cells[1].innerText;
      const potential = parseFloat(row.cells[2].innerText);
      labels.push(state);
      data.push(potential);
  });

  const solarCtx = document.getElementById('solarChart').getContext('2d');
  new Chart(solarCtx, {
      type: 'bar',
      data: {
          labels: labels,
          datasets: [{
              label: 'Solar Energy Potential (GWp)',
              data: data,
              backgroundColor: 'rgba(0, 124, 62, 0.7)',
              borderColor: 'rgba(0, 124, 62, 1)',
              borderWidth: 1
          }]
      },
      options: {
          responsive: true,
          interaction: {
              mode: null
          },
          plugins: {
              tooltip: {
                  enabled: false
              },
              legend: {
                  display: true,
                  position: 'top'
              }
          },
          animation: false,
          scales: {
              y: {
                  beginAtZero: true,
                  title: {
                      display: true,
                      text: 'Potential (GWp)'
                  }
              },
              x: {
                  title: {
                      display: true,
                      text: 'States'
                  }
              }
          }
      }
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById('sectorChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ["Solar Power", "Wind Power", "Bio Energy", "Small Hydro", "Hybrid/RTC", "Large Hydro"],
      datasets: [
        {
          label: "Installed Capacity (GW)",
          data: [63.30, 41.93, 10.73, 4.94, 0, 46.85],
          backgroundColor: "#4CAF50"
        },
        {
          label: "Under Implementation (GW)",
          data: [51.13, 12.93, 0, 0.54, 0, 14.15],
          backgroundColor: "#2196F3"
        },
        {
          label: "Tendered (GW)",
          data: [20.34, 1.20, 0, 0, 11.06, 0],
          backgroundColor: "#FFC107"
        },
        {
          label: "Total Installed/Pipeline (GW)",
          data: [134.77, 56.06, 10.73, 5.48, 11.06, 61.00],
          backgroundColor: "#9C27B0"
        }
      ]
    },
    options: {
      responsive: true,
      interaction: {
        mode: null
      },
      plugins: {
        tooltip: {
          enabled: false
        },
        legend: {
          display: true,
          position: 'top'
        }
      },
      animation: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const ctx = document.getElementById('estimateChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ["Solar Power", "Wind Power", "Bio Energy", "Small Hydro", "Hybrid/RTC", "Large Hydro"],
      datasets: [
        {
          label: "Installed Capacity (GW)",
          data: [63.30, 41.93, 10.73, 4.94, 0, 46.85],
          backgroundColor: "#4CAF50"
        },
        {
          label: "Under Implementation (GW)",
          data: [51.13, 12.93, 0, 0.54, 0, 14.15],
          backgroundColor: "#2196F3"
        },
        {
          label: "Tendered (GW)",
          data: [20.34, 1.20, 0, 0, 11.06, 0],
          backgroundColor: "#FFC107"
        },
        {
          label: "Total Installed/Pipeline (GW)",
          data: [134.77, 56.06, 10.73, 5.48, 11.06, 61.00],
          backgroundColor: "#9C27B0"
        }
      ]
    },
    options: {
      responsive: true,
      interaction: {
        mode: null
      },
      plugins: {
        tooltip: {
          enabled: false
        },
        legend: {
          display: true,
          position: 'top'
        }
      },
      animation: false,
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const canvas = document.getElementById("energyStorageChart");

  if (canvas) {
    const ctx = canvas.getContext("2d");

    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: [
          "Inverter", "Telecom", "UPS", "Grid-Scale Solar", "Distribution Utility ESS",
          "BTM Rooftop Solar", "Grid-Scale Wind", "HVAC/R", "Diesel Replacement",
          "Fast Response AS", "Microgrids"
        ],
        datasets: [{
          data: [44, 19, 15, 7, 5, 3, 3, 2, 1, 1, 0],
          backgroundColor: [
            "#003f5c", "#2f4b7c", "#665191", "#a05195", "#d45087",
            "#f95d6a", "#ff7c43", "#ffa600", "#66c2a5", "#fc8d62", "#8da0cb"
          ]
        }]
      },
      options: {
        responsive: true,
        interaction: {
          mode: null
        },
        plugins: {
          tooltip: {
            enabled: false
          },
          legend: {
            position: 'bottom'
          }
        },
        animation: false
      }
    });
  } else {
    console.error("Canvas element not found!");
  }
});
