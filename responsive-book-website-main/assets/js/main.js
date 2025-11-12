/*=============== SEARCH ===============*/
const searchButton = document.getElementById('search-button'),
      searchClose = document.getElementById('search-close'),
      searchContent = document.getElementById('search-content');

/* == SEARCH SHOW  == */
/* Validate if content exists */
if(searchButton){
    searchButton.addEventListener('click', () => {
        searchContent.classList.add('show-search');
    });
}

/* == SEARCH HIDDEN == */
/* Validate if content exists */
if(searchClose){
    searchClose.addEventListener('click', () => {
        searchContent.classList.remove('show-search');
    });
}

/*=============== LOGIN ===============*/
const loginButton = document.getElementById('login-button'),
      loginClose = document.getElementById('login-close'),
      loginContent = document.getElementById('login-content');

/* == LOGIN SHOW  == */
/* Validate if content exists */
if(loginButton){
    loginButton.addEventListener('click', () => {
        loginContent.classList.add('show-login');
    });
}

/* == LOGIN HIDDEN == */
/* Validate if content exists */
if(loginClose){
    loginClose.addEventListener('click', () => {
        loginContent.classList.remove('show-login');
    });
}

/*=============== ADD SHADOW HEADER ===============*/
const shadowHeader = () => {
    const header = document.getElementById('header');
    // When the scroll is greater than 50 viewport height
    window.scrollY >= 50 ? header.classList.add('shadow-header')
                       : header.classList.remove('shadow-header');
};
window.addEventListener('scroll', shadowHeader);

/*=============== HOME SWIPER ===============*/
let swiperHome;
const homeSwiperElement = document.querySelector('.home__swiper');
if (homeSwiperElement) {
    swiperHome = new Swiper('.home__swiper', {
        loop: true,
        spaceBetween: -24,
        grabCursor: true,
        slidesPerView: 'auto',
        centeredSlides: true,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        breakpoints: {
            1220: {
                spaceBetween: -32,
            }
        }
    });
}

/*=============== FEATURED SWIPER ===============*/
let swiperFeatured;
const featuredSwiperElement = document.querySelector('.featured__swiper');
if (featuredSwiperElement && typeof Swiper !== 'undefined') {
    swiperFeatured = new Swiper('.featured__swiper', {
        loop: true,
        spaceBetween: 16,
        grabCursor: true,
        slidesPerView: 1,
        centeredSlides: false,

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },

        breakpoints: {
            576: {
                slidesPerView: 2
            },
            768: {
                slidesPerView: 3
            },
            1150: {
                slidesPerView: 4,
                centeredSlides: false,
            }
        }
    });
    console.log('Featured Swiper initialized');
} else {
    console.log('Featured Swiper not initialized - element or Swiper not found')
}

/*=============== NEW SWIPER ===============*/
let swiperNew;
const newSwiperElement = document.querySelector('.new__swiper');
if (newSwiperElement && typeof Swiper !== 'undefined') {
    swiperNew = new Swiper('.new__swiper', {
        loop: true,
        spaceBetween: 16,
        slidesPerView: 1,
        grabCursor: true,

        breakpoints: {
            576: {
                slidesPerView: 2,
            },
            768: {
                slidesPerView: 3,
            },
            1150: {
                slidesPerView: 3,
            }
        }
    }); console.log('New Swiper initialized');
} else {
    console.log('New Swiper not initialized- element or swiper not found');
  
}

/*=============== TESTIMONIAL SWIPER ===============*/
let swiperTestimonial;
const testimonialSwiperElement = document.querySelector('.testimonial__swiper');
if (testimonialSwiperElement) {
    swiperTestimonial = new Swiper('.testimonial__swiper', {
        loop: true,
        spaceBetween: 16,
        grabCursor: true,
        slidesPerView: 1,
        centeredSlides: false,

        breakpoints: {
            576: {
                slidesPerView: 2,
            },
            1150: {
                slidesPerView: 3,
                centeredSlides: false,
            }
        }
    }); console.log('Testimonial Swiper initialized');
} else{
    console.log('Testimonial Swiper not initialized - element or swiper not found ');
}

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 350 viewport height, add the show-scroll class
    window.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
              : scrollUp.classList.remove('show-scroll');
};
window.addEventListener('scroll', scrollUp);

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if (sectionsClass) {
            if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
                sectionsClass.classList.add('active-link');
            } else {
                sectionsClass.classList.remove('active-link');
            }
        }
    });
};
window.addEventListener('scroll', scrollActive);

/*=============== DARK LIGHT THEME ===============*/ 
const themeButton = document.getElementById('theme-button');
const darkTheme = 'dark-theme';
const iconTheme = 'ri-sun-line';

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme');
const selectedIcon = localStorage.getItem('selected-icon');

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light';
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line';

// We validate if the user previously chose a topic
if (selectedTheme) {
    // If the validation is fulfilled, we ask what the issue was to know if we activated/deactivated the dark
    document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme);
    themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme);
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme());
    localStorage.setItem('selected-icon', getCurrentIcon());
});

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    // reset: true, // Animations repeat
});

sr.reveal(`.home__data, .featured__container, .new__container, 
          .join__data, .testimonial__container, .footer`);
sr.reveal(`.home__images`, { delay: 600 });
sr.reveal(`.services__card`, { interval: 100 });
sr.reveal('.discount__data', { origin: 'left' });
sr.reveal('.discount__images', { origin: 'right' });

// Additional reveal for better animations
sr.reveal('.featured__card', { interval: 100 });
sr.reveal('.new__card', { interval: 100 });
sr.reveal('.testimonial__card', { interval: 100 });

/*=============== INITIALIZE ON DOM LOAD ===============*/
document.addEventListener('DOMContentLoaded', function() {
    // Initialize scroll effects
    shadowHeader();
    scrollUp();
    scrollActive();
    
});
/* === DEBUG SECTION CHECK === */
function debugSections() {
    console.log('=== DEBUG: Checking Sections ===');

    const sections = [
        {id: 'featured', name:'Featured Books' },
        {id: 'discount', name:'Discount' },
        {id: 'new', name:'New Books' },
        {id: 'testimonial', name:'Testimonial' }
    ];

    sections.forEach(section => {
        const element = document.getElementById(section.id);
        if (element) {
            console.log(`${section.name} section FOUND`);
            // visible border for debugging
            element.style.border ='2px solid green';
            element.style.padding ='10px';
        } else {
            console.log(`${section.name} section not FOUND`);

        }
    });
    // check external libraries
    console.log('Swiper loaded:', typeof Swiper != 'undefined' );
    console.log('ScrollReveal loaded:', typeof ScrollReveal !='undefined');
}

//call debug on load
document.addEventListener('DOMContentLoaded', debugSections);
