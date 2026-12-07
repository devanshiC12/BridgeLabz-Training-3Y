$(function () {
  const escapeHtml = s => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const escapeRegex = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  // keep original titles so highlighting can be rebuilt from scratch each keystroke
  $(".course .title").each(function () { $(this).data("orig", $(this).text()); });

  function filter() {
    const q = $.trim($("#search").val()).toLowerCase();
    let matched = 0;

    $(".course").each(function () {
      const $title = $(this).find(".title");
      const orig = $title.data("orig");
      const isMatch = !q || ($title.data("orig") + " " + $(this).find("p").text()).toLowerCase().includes(q);

      // 3. .toggle(true/false) shows matches and hides the rest
      $(this).toggle(isMatch);
      if (isMatch) matched++;

      // 2. Wrap matched text in <span class="match">, then style it with .css()
      const html = q
        ? escapeHtml(orig).replace(new RegExp("(" + escapeRegex(escapeHtml(q)) + ")", "gi"), '<span class="match">$1</span>')
        : escapeHtml(orig);
      $title.html(html);
    });
    $(".match").css({ "background-color": "yellow", "font-weight": "bold" });

    // 4. Live count
    $("#count").text(matched + " of " + $(".course").length + " courses found");
  }

  // 1. Real-time filtering on every key release
  $("#search").on("keyup", filter);

  // 5. Clear -> empty input and show everything again
  $("#clearBtn").on("click", function () { $("#search").val("").focus(); filter(); });

  filter();
});
