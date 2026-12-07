$(function () {
  // 1. Click question -> toggle its answer (sibling .answer)
  $(".question").on("click", function () {
    $(this).next(".answer").slideToggle(200);
  });

  // 2. Hover -> change colour via a CSS class
  $(".question").hover(
    function () { $(this).addClass("hover"); },
    function () { $(this).removeClass("hover"); }
  );

  // 3. Double-click -> collapse every answer
  //    (dblclick also fires two clicks first, but the final state is "all closed")
  $(".question").on("dblclick", function () {
    $(".answer").slideUp(200);
  });

  // 4. Focus on input inside answer -> highlight its parent question
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").addClass("highlight");
  });

  // 5. Blur -> reset the inline background colour
  $(".answer input").on("blur", function () {
    $(this).closest(".faq-item").find(".question").removeClass("highlight").css("background-color", "");
  });
});
