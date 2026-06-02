 setTimeout(function(){
        $('body').addClass('loaded');
        $('h1').css('color','#222222');
    }, 3000);

  // Back To top

 $("#back-to-top").hide();
    $(function () {
            $(window).scroll(function(){
            if ($(window).scrollTop()>100){
            $("#Atop").fadeIn(1500);
            }
            else
            {
            $("#Atop").fadeOut(1500);
            }
            });
            //back to top
            $("#Atop").click(function(){
            $('body,html').animate({scrollTop:0},1000);
            return false;
    });
 });

 // on scorll show menu

  var headerTop = $('.navbar_common').offset().top;
        var headerBottom = headerTop + 120; // Sub-menu should appear after this distance from top.
        $(window).scroll(function () {
            var scrollTop = $(window).scrollTop(); // Current vertical scroll position from the top
            if (scrollTop > headerBottom) { // Check to see if we have scrolled more than headerBottom
                if (($(".navbar-default").is(":visible") === false)) {
                    $('.navbar-default').fadeIn('slow');
                }
            } else {
                if ($("#menu_s").is(":visible")) {
                    $('#menu_s').fadeOut();
                }
            }
        });  



  $( function() {
                /*
                - how to call the plugin:
                $( selector ).cbpQTRotator( [options] );
                - options:
                {
                    // default transition speed (ms)
                    speed : 700,
                    // default transition easing
                    easing : 'ease',
                    // rotator interval (ms)
                    interval : 8000
                }
                - destroy:
                $( selector ).cbpQTRotator( 'destroy' );
                */

                $( '#cbp-qtrotator' ).cbpQTRotator();

            } );



  /* Navigation Scroll*/

    $(document).ready(function(){
        
        /** 
         * This part does the "fixed navigation after scroll" functionality
         * We use the jQuery function scroll() to recalculate our variables as the 
         * page is scrolled/
         */
        $(window).scroll(function(){
            var window_top = $(window).scrollTop() + 12; // the "12" should equal the margin-top value for nav.stick
            var div_top = $('#navbar').offset().top;
                if (window_top > div_top) {
                    $('nav').addClass('stick');
                } else {
                    $('nav').removeClass('stick');
                }
        });
        
        
        /**
         * This part causes smooth scrolling using scrollto.js
         * We target all a tags inside the nav, and apply the scrollto.js to it.
         */
        $("nav a").click(function(evn){
            evn.preventDefault();
            $('html,body').scrollTo(this.hash, this.hash); 
        });
        
        
        
        /**
         * This part handles the highlighting functionality.
         * We use the scroll functionality again, some array creation and 
         * manipulation, class adding and class removing, and conditional testing
         */
        var aChildren = $("nav li").children(); // find the a children of the list items
        var aArray = []; // create the empty aArray
        for (var i=0; i < aChildren.length; i++) {    
            var aChild = aChildren[i];
            var ahref = $(aChild).attr('href');
            aArray.push(ahref);
        } // this for loop fills the aArray with attribute href values
        
        $(window).scroll(function(){
            var windowPos = $(window).scrollTop(); // get the offset of the window from the top of page
            var windowHeight = $(window).height(); // get the height of the window
            var docHeight = $(document).height();
            
            for (var i=0; i < aArray.length; i++) {
                var theID = aArray[i];
                var divPos = $(theID).offset().top; // get the offset of the div from the top of page
                var divHeight = $(theID).height(); // get the height of the div in question
                if (windowPos >= divPos && windowPos < (divPos + divHeight)) {
                    $("a[href='" + theID + "']").addClass("nav-active");
                } else {
                    $("a[href='" + theID + "']").removeClass("nav-active");
                }
            }
            
            if(windowPos + windowHeight == docHeight) {
                if (!$("nav li:last-child a").hasClass("nav-active")) {
                    var navActiveCurrent = $(".nav-active").attr("href");
                    $("a[href='" + navActiveCurrent + "']").removeClass("nav-active");
                    $("nav li:last-child a").addClass("nav-active");
                }
            }
        }); 
});


 