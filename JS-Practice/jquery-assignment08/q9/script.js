// ---------- jQuery 1.12.4 ($v1): carousel + active widget ----------
(function ($) {
  $(function () {
    // 1. Carousel: fade between slides every 3 seconds
    const $slides = $("#carouselWidget .slide9");
    let i = 0;
    $slides.eq(0).show();
    setInterval(function () {
      $slides.eq(i).fadeOut(300, function () {
        i = (i + 1) % $slides.length;
        $slides.eq(i).fadeIn(300);
      });
    }, 3000);

    // 3. Highlight the active widget on click
    $(".widget").on("click", function () {
      $(".widget").removeClass("active");
      $(this).addClass("active");
    });
  });
})($v1);

// ---------- jQuery 3.7.1 ($v3): modal + tooltips ----------
(function ($) {
  $(function () {
    // 2. Modal popup
    $("#openModal").on("click", () => $("#modal").fadeIn(150));
    $("#closeModal").on("click", () => $("#modal").fadeOut(150));
    $("#modal").on("click", function (e) { if (e.target === this) $(this).fadeOut(150); });

    // 4. Tooltips: create on mouseenter, move with mouse, destroy on mouseleave
    $("[data-tip]").on("mouseenter", function () {
      $('<div class="tip"></div>').text($(this).data("tip")).appendTo("body");
    }).on("mousemove", function (e) {
      $(".tip").css({ top: e.pageY + 14, left: e.pageX + 10 });
    }).on("mouseleave", function () {
      $(".tip").remove();
    });
  });

  // 5. Prove both versions run together
  $(function () {
    $("#versions").text("Running side by side: jQuery " + $v1.fn.jquery + " and jQuery " + $.fn.jquery);
  });
})($v3);
