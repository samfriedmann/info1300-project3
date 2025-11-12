
$(document).ready(function () {
    
    if (window.matchMedia("(max-width: 600px)").matches) {
        $("#main-burger-button").removeClass("active");
        $("#main-menu").removeClass("active");
    } else {
        $("#main-burger-button").addClass("active");
        $("#main-menu").addClass("active");
    }

    $("#main-burger-button").on("click", function () {
        if ($("#main-menu").hasClass("active")) {
            $("#main-menu").removeClass("active");
        } else {
            $("#main-menu").addClass("active");
        }
    });

});


$(window).on("resize", function () {
    if (window.matchMedia("(max-width: 600px)").matches) {
        $("#main-burger-button").removeClass("active");
        $("#main-menu").removeClass("active");
    } else {
        $("#main-burger-button").addClass("active");
        $("#main-menu").addClass("active");
    }
});
