$(document).ready(function () {

    $("#show-map").on("click", function () {
        $("#map-overlay").removeClass("hidden");
    });

    $("#close-map").on("click", function () {
        $("#map-overlay").addClass("hidden");
    });

});
