  $( document ).ready(function() {
    // Randomise which globe is shown in the logo
    var rand = Math.random();

    if (rand <= 0.333) {
      var emojis = "⚡🌍"; // europe-africa globe
    } else if (rand > 0.333 && rand <= 0.667) {
      var emojis = "⚡🌏"; // asia-australia globe
    } else {
      var emojis = "⚡🌎"; // americas globe
    }
    $( ".emojis" ).html(emojis);
  });
