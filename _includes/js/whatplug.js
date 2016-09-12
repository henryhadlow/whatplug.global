(function($){
  $(function(){
    $(".country-list").hide();
    $(".country-select").show();
    $('select').selectToAutocomplete();
    $('form').submit(function(){
      formData = $(this).serializeArray();

      $( ".error-message.blank" ).hide();
      $( ".error-message.blank" ).hide();

      function findElement(arr, propName, propValue) {
        for (var i=0; i < arr.length; i++)
          if (arr[i][propName] == propValue)
            return arr[i];
      }

      var origin = findElement(formData, "name", "origin");
      var originURL = findElement(formData, "name", "origin-url");
      var destination = findElement(formData, "name", "destination");
      var destinationURL = findElement(formData, "name", "destination-url");

      // If the originURL is already supplied, get its value
      if (originURL) {
        originURL = originURL["value"];
      }
      // If the destinationURL is already supplied, get its value
      if (destinationURL) {
        destinationURL = destinationURL["value"];
      }

      // If the origin is supplied, look up the originURL
      if (origin) {
        originValue = origin["value"];
        selectBox = $( this ).find( "select[name='origin']" ),find( "option[name='origin']" );
        originOption = selectBox.find( "option[value='" + originValue + "']" );
        var originURL = originOption.attr( "data-origin-url" );
      }

      // If the destination is supplied, look up the destinationURL
      if (destination && destination != "") {
        destinationValue = destination["value"];
        selectBox = $( this ).find( "select[name='destination']" );
        destinationOption = selectBox.find( "option[value='" + destinationValue + "']" );
        var destinationURL = destinationOption.attr( "data-destination-url" );
      }

      // Construct the full URL and navigate to it
      if ( origin && destination ) {
        if ( originValue === "" && destinationValue === "" ) {
          $( ".error-message.blank" ).show();
        } else if ( originURL && destinationURL ) {
          if ( originURL == destinationURL ) {
            $( ".error-message.match" ).show();
          } else {
            var navigateTo = "/from/" + originURL + "/to/" + destinationURL;
          }
        } else if ( originURL ) {
          var navigateTo = "/from/" + originURL;
        } else if ( destinationURL ) {
          var navigateTo = "/to/" + destinationURL;
        }
      } else if ( origin ) {
        if ( originValue === "" ) {
          $( ".error-message.blank" ).show();
        } else if ( originURL && destinationURL ) {
          var navigateTo = "/from/" + originURL + "/to/" + destinationURL;
        }
      } else if ( destination ) {
        if ( destinationValue === "" ) {
          $( ".error-message.blank" ).show();
        } else if ( originURL && destinationURL ) {
          var navigateTo = "/from/" + originURL + "/to/" + destinationURL;
        }
      }

      if ( navigateTo ) {
        window.location.href = navigateTo;
      }
      return false;
    });
  });
})(jQuery);
