let aboutOffset = $("#about").offset().top;

export function initUI() {
  $(window).scroll(function () {
    let windowScroll = $(window).scrollTop();

    if (windowScroll > aboutOffset - 50) {
      $("nav").css("paddingLeft", "60px");
      $("nav").css("paddingRight", "60px");
      $("#btn-up").fadeIn(500);
    } else {
      $("nav").css("paddingLeft", "0");
      $("nav").css("paddingRight", "0");
      $("#btn-up").fadeOut(500);
    }
  });
}
