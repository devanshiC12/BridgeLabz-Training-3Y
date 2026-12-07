$(function () {
  // 5. Build a success message, insert into DOM, auto-remove after 3s
  function showMessage(text) {
    $("<p>", { class: "msg", role: "status", text: text })
      .appendTo("#messages")
      .delay(3000).fadeOut(400, function () { $(this).remove(); });
  }

  // 1 & 2. Subscribe / Unsubscribe toggle notification state
  $("#subscribeBtn").on("click", function () {
    $("#notifStatus").text("Enabled").removeClass("off").addClass("on");
    showMessage("Notifications enabled.");
  });
  $("#unsubscribeBtn").on("click", function () {
    $("#notifStatus").text("Disabled").removeClass("on").addClass("off");
    showMessage("Notifications disabled.");
  });

  // 3 & 4. Bind handlers directly with .on() on every topic (old AND newly added)
  function bindTopic($topic) {
    // click topic text -> toggle active
    $topic.on("click", function () { $(this).toggleClass("active"); });

    // remove button -> detach the topic's click handler with .off(), then delete it
    $topic.find(".remove").on("click", function (e) {
      e.stopPropagation();
      const name = $topic.find("span").text();
      $topic.off("click");          // detach the .on("click") handler
      $topic.slideUp(200, function () { $(this).remove(); });
      showMessage('Removed "' + name + '".');
    });
  }

  $(".topic").each(function () { bindTopic($(this)); });

  // 3. Add new topic dynamically, then attach events to it
  $("#addForm").on("submit", function (e) {
    e.preventDefault();
    const name = $.trim($("#newTopic").val());
    if (!name) return;
    const $li = $('<li class="topic"><span></span><button class="remove">Remove</button></li>');
    $li.find("span").text(name);    // .text() avoids HTML injection
    $("#topics").append($li);
    bindTopic($li);
    $("#newTopic").val("");
    showMessage('Subscribed to "' + name + '".');
  });
});
