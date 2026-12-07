$(function () {
  // 4. Attribute selector: only products that HAVE data-discount get styled + a badge
  $(".product[data-discount]").each(function () {
    $(this).addClass("discounted")
           .append('<span class="badge">-' + $(this).data("discount") + '%</span>');
  });

  // 1 + 5. Click product: alert if out of stock (data-stock="0"), else highlight it
  $(".product").on("click", function () {
    if ($(this).is('[data-stock="0"]')) {
      alert($(this).find("h3").text() + " is out of stock!");
      return;
    }
    $(".product").not(this).removeClass("highlight"); // only one highlighted at a time
    $(this).toggleClass("highlight");
  });

  // 2. Hover: slide extra details in/out (.stop() prevents animation queue buildup)
  $(".product").hover(
    function () { $(this).find(".details").stop(true, true).slideDown(150); },
    function () { $(this).find(".details").stop(true, true).slideUp(150); }
  );

  // 3. Favorite: toggle "selected" class; stopPropagation so the product click doesn't fire
  $(".fav").on("click", function (e) {
    e.stopPropagation();
    $(this).toggleClass("selected").text($(this).hasClass("selected") ? "♥" : "♡");
  });
});
