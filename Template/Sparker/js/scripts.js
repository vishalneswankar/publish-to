
// Loader
$(window).on("load", function (e) {
   $(".loader-wrapper").fadeOut("slow");
})

// Navigation 

$(".menu_show").click(function(){
  $(".navigation").animate({right: "0px"});
  $(".menu_show").hide();
  $(".menu_hide").show();
})

$(".menu_hide").click(function(){
  $(".navigation").animate({right: "-100px"});
  $(".menu_show").show();
  $(".menu_hide").hide();
})


$(document).ready(function(){
    $('[data-toggle="tooltip"]').tooltip();   
});

$(".navigation li a[href^='#']").on('click', function(e) {

   // prevent default anchor click behavior
   e.preventDefault();

   // store hash
   var hash = this.hash;

   // animate
   $('html, body').animate({
       scrollTop: $(hash).offset().top
     }, 1000, function(){

       // when done, add hash to url
       // (default click behaviour)
       window.location.hash = hash;
     });

});


// Main Slider
$(function () {
$("#slider").responsiveSlides({
        auto: true,
        pager: false,
        speed: 200,
        nav: true, 
        timeout: 4000, 

 });

$('.scroll-down').click (function() {
      $('html, body').animate({scrollTop: $('.slideshow').offset().top }, 'slow');
      return false;
});
});

// Portfolio Slider

$(".regular").slick({
    dots: true,
    arrows:false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:2000,
    responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
       }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1
      }
      }
  ]
});

// Portfolio image pop up


$('.image-link').magnificPopup({
  type: 'image',
  mainClass: 'mfp-with-zoom', // this class is for CSS animation below

  zoom: {
    enabled: true, // By default it's false, so don't forget to enable it

    duration: 300, // duration of the effect, in milliseconds
    easing: 'ease-in-out', // CSS transition easing function

    // The "opener" function should return the element from which popup will be zoomed in
    // and to which popup will be scaled down
    // By defailt it looks for an image tag:
    opener: function(openerElement) {
      // openerElement is the element on which popup was initialized, in this case its <a> tag
      // you don't need to add "opener" option if this code matches your needs, it's defailt one.
      return openerElement.is('img') ? openerElement : openerElement.find('img');
    }
  },
  gallery:{
    enabled:true
  }
});

// Team Background Image Slider

$("#team").backgroundCycle({
    imageUrls: [
        'images/team_slide1.jpg',
        'images/team_slide2.jpg',
        'images/team_slide3.jpg'
    ],
    fadeSpeed: 1000,
    duration: 2000,
    backgroundSize: SCALING_MODE_COVER
});


// Testimonial Slider

var $testimonial_slider = $(".testimonial_slider"), $bullets = $(".bullets");
function calculateHeight(){
  var height = $(".slide.active").outerHeight();
  $testimonial_slider.height(height);
}

$(window).resize(function() {
  calculateHeight();
    clearTimeout($.data(this, 'resizeTimer'));
});

function resetSlides(){
  $(".slide.inactive").removeClass("inactiveRight").removeClass("inactiveLeft");
}

function gotoSlide($activeSlide, $slide, className){
   $activeSlide.removeClass("active").addClass("inactive "+className);
   $slide.removeClass("inactive").addClass("active");
   calculateHeight();
   resetBullets();
   setTimeout(resetSlides, 300);
}

$(".next").on("click", function(){
   var $activeSlide = $(".slide.active"),
     $nextSlide = $activeSlide.next(".slide").length != 0 ? $activeSlide.next(".slide") : $(".slide:first-child");
     console.log($nextSlide);
     gotoSlide($activeSlide, $nextSlide, "inactiveLeft");
});
$(".previous").on("click",  function(){
   var $activeSlide = $(".slide.active"),
     $prevSlide = $activeSlide.prev(".slide").length != 0 ? $activeSlide.prev(".slide") : $(".slide:last-child");

     gotoSlide($activeSlide, $prevSlide, "inactiveRight");
});
$(document).on("click", ".bullet", function(){
  if($(this).hasClass("active")){
    return;
  }
  var $activeSlide = $(".slide.active");
  var currentIndex = $activeSlide.index();
  var targetIndex = $(this).index();
  console.log(currentIndex, targetIndex);
  var $theSlide = $(".slide:nth-child("+(targetIndex+1)+")");
  gotoSlide($activeSlide, $theSlide, currentIndex > targetIndex ? "inactiveRight" : "inactiveLeft");
})
function addBullets(){
  var total = $(".slide").length, index = $(".slide.active").index();
  for (var i=0; i < total; i++){
    var $bullet = $("<div>").addClass("bullet");
    if(i==index){
      $bullet.addClass("active"); 
    }
    $bullets.append($bullet);
  }
}
function resetBullets(){
  $(".bullet.active").removeClass("active");
  var index = $(".slide.active").index()+1;
  console.log(index);
  $(".bullet:nth-child("+index+")").addClass("active");
}
addBullets();
calculateHeight();  


// Clients Slider

$(".clients_slide").slick({
    dots: false,
    arrows:false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay:true,
    autoplaySpeed:2000,
    responsive: [
    {
      breakpoint: 767,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
       }
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1
      }
      }
  ]
});


// Header backgroun animation effect
 particlesJS("particles-js", {
  "particles": {
    "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 800
      }
    },
     "color": {
      "value": ["#9C27B0", "#2196F3", "#4CAF50", "#FFEB3B", "#FF9800", "#E91E63"]

    },
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#000000"
      },
      "polygon": {
        "nb_sides": 15
      },
      "image": {
        "src": "img/github.svg",
        "width": 100,
        "height": 100
      }
    },
    "opacity": {
      "value": 0.87,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.15,
        "sync": false
      }
    },
    "size": {
      "value": 3,
      "random": false,
      "anim": {
        "enable": true,
        "speed": 2,
        "size_min": 1.5,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 100,
      "color": "#e0e0e0",
      "opacity": 1,
      "width": 1.2
    },
    "move": {
      "enable": true,
      "speed": 5,
      "direction": "none",
      "random": true,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
      "attract": {
        "enable": false,
        "rotateX": 600,
        "rotateY": 1200
      }
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "bubble"
      },
      "onclick": {
        "enable": true,
        "mode": "push"
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 100,
        "line_linked": {
          "opacity": 1
        }
      },
      "bubble": {
        "distance": 10,
        "size": 5,
        "duration": 5,
        "opacity": 1,
        "speed": 1
      },
      "repulse": {
        "distance": 200,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 4
      },
      "remove": {
        "particles_nb": 2
      }
    }
  },
  "retina_detect": true
});

// requestAnimationFrame(update);;

// blog background animation

var WIDTH = window.innerWidth,
    HEIGHT = window.innerHeight,
    MAX_PARTICLES = 200,
    DRAW_INTERVAL = 30,
    container = document.querySelector('#blog'),
    canvas = document.querySelector('#blog_bg'),
    context = canvas.getContext('2d'),
    particles = new Array();

function setDimensions(e) {
    WIDTH = window.innerWidth;
    HEIGHT = window.innerHeight;
    container.style.width = WIDTH+'px';
    container.style.height = HEIGHT+'px';
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
}
setDimensions();
window.addEventListener('resize', setDimensions);

function Circle() {
    this.settings = {ttl:8000, xmax:2, ymax:2, rmax:3, rt:1, xdrift:4, ydrift: 4, random:false, blink:true};

    this.reset = function() {
        this.x = WIDTH*Math.random();
        this.y = HEIGHT*Math.random();
        this.r = ((this.settings.rmax-1)*Math.random());
        this.dx = (Math.random()*this.settings.xmax) * (Math.random() < .5 ? -1 : 1);
        this.dy = (Math.random()*this.settings.ymax) * (Math.random() < .5 ? -1 : 1);
        this.hl = (this.settings.ttl/DRAW_INTERVAL)*(this.r/this.settings.rmax);
        this.rt = Math.random()*this.hl;
        this.settings.rt = Math.random()+1;
        this.stop = Math.random()*.2+.4;
        this.settings.xdrift *= Math.random() * (Math.random() < .5 ? -1 : 1);
        this.settings.ydrift *= Math.random() * (Math.random() < .5 ? -1 : 1);
    }

    this.fade = function() {
        this.rt += this.settings.rt;
    }

    this.draw = function() {
        if(this.settings.blink && (this.rt <= 0 || this.rt >= this.hl)) {
            this.settings.rt = this.settings.rt*-1;
        } else if(this.rt >= this.hl) {
            this.reset();
        }

        var newo = 1-(this.rt/this.hl);
        context.beginPath();
        context.arc(this.x, this.y, this.r, 0, Math.PI*2, true);
        context.closePath();

        var cr = this.r*newo;
        gradient = context.createRadialGradient(this.x, this.y, 0, this.x, this.y, (cr <= 0 ? 1 : cr));
        gradient.addColorStop(0.0, 'rgba(255,255,255,'+newo+')');
        gradient.addColorStop(this.stop, 'rgba(77,101,181,'+(newo*.6)+')');
        gradient.addColorStop(1.0, 'rgba(77,101,181,0)');
        context.fillStyle = '#e74c3c';
        context.fill();
    }

    this.move = function() {
        this.x += (this.rt/this.hl)*this.dx;
        this.y += (this.rt/this.hl)*this.dy;
        if(this.x > WIDTH || this.x < 0) this.dx *= -1;
        if(this.y > HEIGHT || this.y < 0) this.dy *= -1;
    }

    this.getX = function() { return this.x; }
    this.getY = function() { return this.y; }
}

for (var i = 0; i < MAX_PARTICLES; i++) {
    particles.push(new Circle());
    particles[i].reset();
}

function draw() {
    context.clearRect(0, 0, WIDTH, HEIGHT);
    for(var i = 0; i < particles.length; i++) {
        particles[i].fade();
        particles[i].move();
        particles[i].draw();
    }
}

setInterval(draw, DRAW_INTERVAL);


 //  Google map 
 
  google.maps.event.addDomListener(window, 'load', init);

  function init() {
      // Basic options for a simple Google Map
      // For more options see: https://developers.google.com/maps/documentation/javascript/reference#MapOptions
      var mapOptions = {
          // How zoomed in you want the map to start at (always required)
          zoom: 12,

          // The latitude and longitude to center the map (always required)
          center: new google.maps.LatLng(40.6700, -73.9400), // New York

          // How you would like to style the map. 
          // This is where you would paste any style found on Snazzy Maps.
          styles: [{"featureType":"administrative","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"landscape","elementType":"all","stylers":[{"visibility":"simplified"},{"hue":"#0066ff"},{"saturation":74},{"lightness":100}]},{"featureType":"poi","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"road","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"road.highway","elementType":"all","stylers":[{"visibility":"off"},{"weight":0.6},{"saturation":-85},{"lightness":61}]},{"featureType":"road.highway","elementType":"geometry","stylers":[{"visibility":"on"}]},{"featureType":"road.arterial","elementType":"all","stylers":[{"visibility":"off"}]},{"featureType":"road.local","elementType":"all","stylers":[{"visibility":"on"}]},{"featureType":"transit","elementType":"all","stylers":[{"visibility":"simplified"}]},{"featureType":"water","elementType":"all","stylers":[{"visibility":"simplified"},{"color":"#5f94ff"},{"lightness":26},{"gamma":5.86}]}]
      };

      // Get the HTML DOM element that will contain your map 
      // We are using a div with id="map" seen below in the <body>
      var mapElement = document.getElementById('map');

      // Create the Google Map using our element and options defined above
      var map = new google.maps.Map(mapElement, mapOptions);

      // Let's also add a marker while we're at it
      var marker = new google.maps.Marker({
          position: new google.maps.LatLng(40.6700, -73.9400),
          map: map,
          title: 'Sparker'
      });
  }