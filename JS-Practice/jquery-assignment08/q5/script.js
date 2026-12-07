$(function () {
  const clearAll = () => $(".employee").removeClass("highlight").css("background-color", "");

  // 1. Click manager -> highlight direct reports (matched via data-manager = manager's id)
  $(".employee.manager").on("click", function () {
    clearAll();
    const id = $(this).data("id");
    $('.employee[data-manager="' + id + '"]').addClass("highlight");
  });

  // 2. Hover name -> .next() is the sibling .contact span; slide it in/out
  $(".employee .name").hover(
    function () { $(this).next(".contact").stop(true, true).slideDown(120).css("display", "block"); },
    function () { $(this).next(".contact").stop(true, true).slideUp(120); }
  );

  // 3. Click department -> its next sibling is <ul.members>; .children() = all <li> members
  $(".dept-name").on("click", function () {
    clearAll();
    $(this).next(".members").children().css("background-color", "#c6f6d5");
  });

  // 4. Random employee -> highlight it, and .siblings() = its teammates
  $("#randomBtn").on("click", function () {
    clearAll();
    const $all = $(".employee");
    const $pick = $all.eq(Math.floor(Math.random() * $all.length));
    $pick.css("background-color", "#fbd38d");            // chosen one (orange)
    $pick.siblings().css("background-color", "#bee3f8"); // siblings (blue)
  });

  // 5. Collapse/expand: .parent() = the department <li>, .find() = its .members list
  $(".toggle-team").on("click", function () {
    $(this).parent().find(".members").slideToggle(200);
    $(this).text($(this).text() === "Collapse" ? "Expand" : "Collapse");
  });
});
