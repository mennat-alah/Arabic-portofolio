// change navbar link while scrolling
export function initNavScroller() {
  $(window)
    .on("scroll", function () {
      const scrollPos = $(window).scrollTop() + $("nav").outerHeight() + 1;

      $(
        "#hero-section, #about, #projects, #experience, #testimonial, #connection",
      ).each(function () {
        const top = $(this).offset().top;
        const bottom = top + $(this).outerHeight();
        const isActive = scrollPos >= top && scrollPos < bottom;

        const link = $("a.nav-link[href='#" + this.id + "']");
        link
          .toggleClass("text-primary", isActive)
          .toggleClass("text-muted", !isActive);
        link.siblings(".nav-link-dec").css("right", isActive ? "0" : "-105%");
      });
    })
    .trigger("scroll"); // also run once when the page loads
}
