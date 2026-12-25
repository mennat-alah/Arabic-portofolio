const root = document.documentElement;
const fonts = ["alexandria", "tajawal", "cairo"];

function setFont(font) {
  // swap the font class on <body>
  $("body")
    .removeClass(fonts.map((f) => "font-" + f).join(" "))
    .addClass("font-" + font);

  // mark the selected button
  $(".font-btn").each(function () {
    const selected = this.dataset.font === font;
    $(this)
      .toggleClass("border-primary bg-border", selected)
      .toggleClass("border-border", !selected);
    $(this).find(".font-check").toggleClass("hidden", !selected);
  });
}

function setColors(primary) {
  const button = $(`.color-btn[data-primary="${primary}"]`);
  if (!button.length) return;

  // change the CSS variables that Tailwind uses
  root.style.setProperty("--color-primary", primary);
  root.style.setProperty("--color-secondary", button.data("secondary"));
  root.style.setProperty("--color-accent", button.data("accent"));

  // move the selection border
  $(".color-btn").removeClass("border-primary").addClass("border-transparent");
  button.removeClass("border-transparent").addClass("border-primary");
}

export function initSettings() {
  $(".font-btn").on("click", function () {
    setFont(this.dataset.font);
    localStorage.setItem("font", this.dataset.font);
  });

  $(".color-btn").on("click", function () {
    setColors(this.dataset.primary);
    localStorage.setItem("color", this.dataset.primary);
  });

  $("#reset").on("click", function () {
    setFont("tajawal");
    setColors("#6366f1");
    localStorage.removeItem("font");
    localStorage.removeItem("color");
  });

  // load the saved choices
  setFont(localStorage.getItem("font") || "tajawal");
  setColors(localStorage.getItem("color") || "#6366f1");
}