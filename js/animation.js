let aboutOffset = $("#about").offset().top;
let connectionOffset = $("#connection").offset().top;
let projectsOffset = $("#projects").offset().top;

export function initUI() {
  $(window).scroll(function () {
    let windowScroll = $(window).scrollTop();

    if (windowScroll > aboutOffset - 50) {
      $("nav").css("paddingLeft", "10%");
      $("nav").css("paddingRight", "10%");
      $("#btn-up").fadeIn(500);
    } else {
      $("nav").css("paddingLeft", "0");
      $("nav").css("paddingRight", "0");
      $("#btn-up").fadeOut(500);
    }
  });
}

export function learnMoreBtn() {
  $("#learn-more").click(function () {
    $("body,html").animate({ scrollTop: aboutOffset - 50 }, 1000, "linear");
  });
}

export function exploreProjects() {
  $("#exploreProjects").click(function () {
    $("body,html").animate({ scrollTop: projectsOffset - 50 }, 1000, "linear");
  });
  $("#exploreProject").click(function () {
    $("body,html").animate({ scrollTop: projectsOffset - 50 }, 1000, "linear");
  });
}

export function startConnictions() {
  $("#startConnection").click(function () {
    $("body,html").animate(
      { scrollTop: connectionOffset - 50 },
      1000,
      "linear",
    );
  });
  $("#startConnections").click(function () {
    $("body,html").animate(
      { scrollTop: connectionOffset - 50 },
      1000,
      "linear",
    );
  });
  $("#startConnect").click(function () {
    $("body,html").animate(
      { scrollTop: connectionOffset - 50 },
      1000,
      "linear",
    );
  });
}
