// School Sponsar Auto Scroll / Slide 
$('.slider_main').slick({
  slidesToShow: 4,       // default slides visible
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 1000,
  arrows: false,
  centerMode: true,
  centerPadding: '40px',
  pauseOnHover: false,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 4,   
        centerPadding: '40px',
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,   // 768px-এ 3 slide
        centerPadding: '60px',
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 3,   // 576px-এ 2 slide
        centerPadding: '20px',
      }
    },
    {
      breakpoint: 250,
      settings: {
        slidesToShow: 1,   // 250px-এ 1 slide
        centerPadding: '10px',
      }
    }
  ]
});


// Abouts Us Page Card Scroll / Slide 
$('.about_us_slider').slick({
  slidesToShow: 2,       // Default: large screen
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 1000,
  arrows: false,
  centerMode: true,       
  centerPadding: '60px',
  pauseOnHover: false,

  responsive: [
    {
      breakpoint: 992,   // Tablets / small laptops
      settings: {
        slidesToShow: 2,
        centerMode: true,
        centerPadding: '40px',
      }
    },
    {
      breakpoint: 768,   // iPad portrait / big mobiles
      settings: {
        slidesToShow: 2,
        centerMode: true,
        centerPadding: '10px',
      }
    },
    {
      breakpoint: 576,   // Mobile phones
      settings: {
        slidesToShow: 1,
        centerMode: true,
        centerPadding: '10px',
      }
    },
    {
      breakpoint: 250,   // Very small devices
      settings: {
        slidesToShow: 1,
        centerMode: true,
        centerPadding: '20px',
      }
    }
  ]
});


// Mobile menu icons / side menu hide/show 


const toggler = document.querySelector('.navbar-toggler');
const menu = document.querySelector('.custom-collapse');
const icon = toggler.querySelector('.menu-icon');

toggler.addEventListener('click', () => {
  menu.classList.toggle('show');

  // Icon swap
  if (menu.classList.contains('show')) {
    icon.src = 'assets/img/close.png'; // X icon
  } else {
    icon.src = 'assets/img/menu.png'; // 3-line icon
  }
});

// Close menu when link clicked (mobile)
document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (menu.classList.contains('show')) {
      menu.classList.remove('show');
      icon.src = 'assets/img/menu.png';
    }
  });
});


