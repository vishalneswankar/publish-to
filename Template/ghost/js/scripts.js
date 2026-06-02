// Home Slider	
	$(function () {
	    $("#slider1").responsiveSlides({
	    speed: 800
	    }); 
	});


// on browser scroll header background color change

    $(window).scroll(function() {
    // 100 = The point you would like to fade the nav in.
          
    if ($(window).scrollTop() > 500 ){
            
    $('.navbar-default').addClass('navbar-scroll');
            
    } else {
            
    $('.navbar-default').removeClass('navbar-scroll');
            
        };    
    });

    $('.scroll').on('click', function(e){   
        e.preventDefault()
            
    $('html, body').animate({
              scrollTop : $(this.hash).offset().top
        }, 1500);
    });




// Client Slider
    $(function () {
    $('.owl-carousel').owlCarousel({
        loop:true,
        margin:10,
        responsiveClass:true,
        responsive:{
            0:{
                items:1,
                nav:true
            },
            600:{
                items:3,
                nav:true
            },
            1000:{
                items:6,
                nav:true,
                loop:true
            }
            }
    })
    });

// testimonials slider

   $(document).ready(function() {
        $('#testimonials1')
        .before('<div id="nav">')
        .cycle({
            fx: 'fade', // choose your transition type, ex: fade, scrollUp, scrollRight, shuffle
            pager:  '#nav'
        });

    });


// Google Map
    $(function () {
            google.maps.event.addDomListener(window, 'load', init);
        
            function init() {
                // Basic options for a simple Google Map
                // For more options see: https://developers.google.com/maps/documentation/javascript/reference#MapOptions
                var mapOptions = {
                    // How zoomed in you want the map to start at (always required)
                    zoom: 11,

                    // The latitude and longitude to center the map (always required)
                    center: new google.maps.LatLng(34.054497, -118.238355), // Los Angeles City Hall

                    // How you would like to style the map. 
                    // This is where you would paste any style found on Snazzy Maps.
                  styles: [{"featureType":"administrative.locality","elementType":"all","stylers":[{"hue":"#2c2e33"},{"saturation":7},{"lightness":19},{"visibility":"on"}]},{"featureType":"landscape","elementType":"all","stylers":[{"hue":"#ffffff"},{"saturation":-100},{"lightness":100},{"visibility":"simplified"}]},{"featureType":"poi","elementType":"all","stylers":[{"hue":"#ffffff"},{"saturation":-100},{"lightness":100},{"visibility":"off"}]},{"featureType":"road","elementType":"geometry","stylers":[{"hue":"#bbc0c4"},{"saturation":-93},{"lightness":31},{"visibility":"simplified"}]},{"featureType":"road","elementType":"labels","stylers":[{"hue":"#bbc0c4"},{"saturation":-93},{"lightness":31},{"visibility":"on"}]},{"featureType":"road.arterial","elementType":"labels","stylers":[{"hue":"#bbc0c4"},{"saturation":-93},{"lightness":-2},{"visibility":"simplified"}]},{"featureType":"road.local","elementType":"geometry","stylers":[{"hue":"#e9ebed"},{"saturation":-90},{"lightness":-8},{"visibility":"simplified"}]},{"featureType":"transit","elementType":"all","stylers":[{"hue":"#e9ebed"},{"saturation":10},{"lightness":69},{"visibility":"on"}]},{"featureType":"water","elementType":"all","stylers":[{"hue":"#e9ebed"},{"saturation":-78},{"lightness":67},{"visibility":"simplified"}]}]
                };

                // Get the HTML DOM element that will contain your map 
                // We are using a div with id="map" seen below in the <body>
                var mapElement = document.getElementById('map');

                // Create the Google Map using our element and options defined above
                var map = new google.maps.Map(mapElement, mapOptions);

                // Let's also add a marker while we're at it
                var marker = new google.maps.Marker({
                    position: new google.maps.LatLng(34.054497, -118.238355),
                    map: map,
                    title: 'Snazzy!'
                });
            }   

    });


// scroll animation 


    wow = new WOW(
        {
        animateClass: 'animated',
        offset:       100,
        callback:     function(box) {
          console.log("WOW: animating <" + box.tagName.toLowerCase() + ">")
        }
        }
	    );
	    wow.init();
	    document.getElementById('moar').onclick = function() {
	    var section = document.createElement('section');
	    section.className = 'section--purple wow fadeInDown';
	    this.parentNode.insertBefore(section, this);
    }; 


// Loader Animation

 	$(window).load(function() {
               $(".bg_full").fadeOut("slow");
    })

// Back to top

	jQuery(document).ready(function($){
		// browser window scroll (in pixels) after which the "back to top" link is shown
		var offset = 300,
			//browser window scroll (in pixels) after which the "back to top" link opacity is reduced
			offset_opacity = 1200,
			//duration of the top scrolling animation (in ms)
			scroll_top_duration = 700,
			//grab the "back to top" link
			$back_to_top = $('.cd-top');

		//hide or show the "back to top" link
		$(window).scroll(function(){
			( $(this).scrollTop() > offset ) ? $back_to_top.addClass('cd-is-visible') : $back_to_top.removeClass('cd-is-visible cd-fade-out');
			if( $(this).scrollTop() > offset_opacity ) { 
				$back_to_top.addClass('cd-fade-out');
			}
		});

		//smooth scroll to top
		$back_to_top.on('click', function(event){
			event.preventDefault();
			$('body,html').animate({
				scrollTop: 0 ,
			 	}, scroll_top_duration
			);
		});

	});   






