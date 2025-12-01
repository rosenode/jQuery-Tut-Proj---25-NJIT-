$(document).ready(function () {
   $(".card").on("mouseenter", function () {
      $(this).addClass("selected");
   }).on("mouseleave", function () {
      $(this).removeClass("selected");
   });
});