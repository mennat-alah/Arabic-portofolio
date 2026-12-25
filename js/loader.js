export function initLoader() {
  // // loading screen
  $("document").ready(function () {
    //window.load
    $(".loader").fadeOut(1000, function () {
      $("#loading").fadeOut(1000, function () {
        $("#loading").remove();
        $("body").css("overflow", "auto");
      });
    });
  });
}
