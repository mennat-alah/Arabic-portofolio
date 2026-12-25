export function initBtnScroller() {
  // button up scroller
  let topOffset = $("#hero-section").offset().top;

  $("#btn-up").click(function () {
    $("body,html").animate({ scrollTop: topOffset }, 1000, "linear");
  });

  // navigation bar scrolling
  $("nav a[href^='#']").click(function (e) {
    let sectionLink = $(e.target).attr("href");
    let sectionOffset = $(sectionLink).offset().top - $("nav").outerHeight();
    $("body,html").animate({ scrollTop: sectionOffset }, 1000, "linear");
  });
}




