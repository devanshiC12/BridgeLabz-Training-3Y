$(function () {
  // 1-4. One handler for all effect buttons; data-action holds the jQuery method name
  $("button[data-action]").on("click", function () {
    const action = $(this).data("action");                 // e.g. "slideUp"
    const $banner = $("#banner" + $("#target").val());     // the chosen banner
    $banner[action](400);                                  // $banner.slideUp(400) etc.
  });

  // 5. Auto-rotate: fade current slide out, then fade the next one in
  const $slides = $(".rotator .slide");
  let current = 0;
  setInterval(function () {
    const next = (current + 1) % $slides.length;           // wrap around
    $slides.eq(current).fadeOut(400, function () {         // callback runs after fadeOut ends
      $slides.eq(next).fadeIn(400);
    });
    current = next;
  }, 5000);
});
