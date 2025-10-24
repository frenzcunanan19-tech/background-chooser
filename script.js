$(document).ready(function () {
  $(".mini_boxes").click(function (event) {
    event.stopPropagation();
    $(".mini_boxes").removeClass("selected");
    $(this).addClass("selected");

    const newBg = $(this).attr("src");
    $("#main_box").css("background-image", "url(" + newBg + ")");
  });

  $("#main_box").click(function () {
    $("#main_box").css("background-image", "none");
    $(".mini_boxes").removeClass("selected");
  });
});
