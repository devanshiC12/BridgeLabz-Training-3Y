$(function () {
  const quotes = [
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Small steps every day lead to big results.",
    "Don't stop when you're tired. Stop when you're done."
  ];
  let visitor = "Visitor";

  // Pick greeting from current hour (0-23)
  function timeGreeting() {
    const h = new Date().getHours();
    const part = h < 12 ? "Morning" : h < 17 ? "Afternoon" : "Evening";
    return `Good ${part}, ${visitor}!`;
  }

  // 1. Show personalised greeting on load
  $("#greeting").text(timeGreeting());

  // Personalise: update greeting as the user types a name
  $("#visitor").on("input", function () {
    visitor = $.trim($(this).val()) || "Visitor";
    $("#greeting").text(timeGreeting());
  });

  // 2. Replace greeting text with a random motivational quote
  $("#changeBtn").on("click", function () {
    $("#greeting").text(quotes[Math.floor(Math.random() * quotes.length)]);
  });

  // 3. .toggle() flips show/hide of the welcome message
  $("#toggleBtn").on("click", function () {
    $("#welcomeMsg").toggle();
  });

  // 4. Alert when greeting itself is clicked
  $("#greeting").on("click", function () {
    alert("You clicked the greeting: " + $(this).text());
  });
});
