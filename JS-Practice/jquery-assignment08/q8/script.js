$(function () {
  let counter = 5;
  const makePost = (title, cls) =>
    $('<article class="post ' + (cls || "") + '"><h3 class="title"></h3><p>Freshly written content.</p></article>')
      .find(".title").text(title).end();

  // 1. .append() -> add at the END of the list
  $("#addBtn").on("click", function () {
    $("#posts").append(makePost("New Post #" + (++counter)));
  });

  // 2. .prepend() -> add at the START of the list
  $("#featBtn").on("click", function () {
    $("#posts").prepend(makePost("⭐ Featured Post #" + (++counter), "highlight"));
  });

  // 3. Remove the last post
  $("#removeBtn").on("click", function () {
    $("#posts .post").last().remove();
  });

  // Delegated click: works for posts added later; selects exactly one post
  $("#posts").on("click", ".post", function () {
    $(".post").removeClass("selected");
    $(this).addClass("selected");
  });

  // 4. .before() / .after() place the tag relative to the post's title
  $("#tagBtn").on("click", function () {
    const text = $.trim($("#tagText").val());
    const $sel = $(".post.selected");
    if (!text || !$sel.length) return alert("Select a post and type a tag first.");
    const $tag = $('<span class="tag"></span>').text("#" + text);
    const $title = $sel.find(".title");
    $("#tagPos").val() === "before" ? $title.before($tag) : $title.after($tag);
    $("#tagText").val("");
  });

  // 5. Highlight any post whose text contains the keyword (case-insensitive)
  function highlight() {
    const kw = $.trim($("#keyword").val()).toLowerCase();
    $(".post").css("background-color", "");  // reset first
    if (!kw) return;
    $(".post").filter(function () {
      return $(this).text().toLowerCase().includes(kw);
    }).css("background-color", "#fefcbf");
  }
  $("#hlBtn").on("click", highlight);
  $("#keyword").on("keyup", highlight);
  $("#hlClear").on("click", function () { $("#keyword").val(""); highlight(); });
});
