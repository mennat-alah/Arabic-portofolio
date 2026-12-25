export function closeSideBar() {
  $("#close-side-bar").click(function () {
    $("#side-bar").stop().animate({ right: "-300px" }, 1000);
  });
}
export function settingsToggleBtn() {
  $("#settingBtn").click(function () {
    if ($("#side-bar").css("right") == "0px") {
      let sideBoxWidth = "-300px";
      $("#side-bar").animate({ right: `-300px` }, 1000);
    } else {
      $("#side-bar").animate({ right: `0` }, 1000);
    }
  });
}
