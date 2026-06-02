$(document).ready(function () {
    $(".epic_slide").slick({
        arrows: false,
        dots: true,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
    });
});

$(function () {
    $.fn.framePlay = function (u) {
        if ($(this).prop("nodeName") == "IFRAME") {
            console.log("Play Triggered", u);
            $(this).attr("src", u);
        }
    };

    $(".play_btn").click(function () {
        $(this).hide();
        var plyr = $(this).next("iframe");
        var src = plyr.attr("src");
        plyr.framePlay(src + (src.indexOf("?") > -1 ? "&" : "?") + "autoplay=1");
    });
});

$(document).scroll(function () {
    var y = $(this).scrollTop();
    if (y > 400) {
        $('footer').fadeIn();
    } else {
        $('footer').fadeOut();
    }
});

