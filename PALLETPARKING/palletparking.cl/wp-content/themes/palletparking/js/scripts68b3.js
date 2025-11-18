jQuery(function($) {

  var isMobile = {
    Android: function() {
      return navigator.userAgent.match(/Android/i);
    },
    BlackBerry: function() {
      return navigator.userAgent.match(/BlackBerry/i);
    },
    iOS: function() {
      return navigator.userAgent.match(/iPhone|iPad|iPod/i);
    },
    Opera: function() {
      return navigator.userAgent.match(/Opera Mini/i);
    },
    Windows: function() {
      return navigator.userAgent.match(/IEMobile/i);
    },
    any: function() {
      return (isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows());
    }
  };
  $(document).ready(function() {
    $('#menu_toggle').on('click', function() {
      var expanded = $(this).attr('aria-expanded');
      if (expanded == 'true') {
        $('#menu_toggle').removeClass('activo');
      } else {
        $('#menu_toggle').addClass('activo');
      }
    });

    // Funciones form.
    // .FIN FUNCIONES FORM.

  });

  // Función para scroll progresivo.
  $(function() {
    $('#collapseExample a[href*="#"]:not([href="#"])').click(function() {
      if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {

        var target = $(this.hash);
        target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
        if (target.length) {
          $('html,body').animate({
            scrollTop: target.offset().top
          }, 1000);
          return false;
        }
      }
    });
  });


  // var button = $('#videollamada')[0];
  // var elem = $('#caja_form')[0];
  //
  // $(button).on('click', function(e) {
  //   $('#wrap_form').removeClass('ocultar');
  //   $(elem).fadeIn(500);
  //   e.stopPropagation();
  // });
  //
  // $(document).on('click', function(e) {
  //   if ($(e.target).closest(elem).length === 0) {
  //     $(elem).fadeOut(500, function() {
  //       $('#wrap_form').addClass('ocultar');
  //     });
  //   }
  // });
  //
  // $(document).on('keydown', function(e) {
  //   if (e.keyCode === 27) {
  //     $(elem).fadeOut(500, function() {
  //       $('#wrap_form').addClass('ocultar');
  //     });
  //
  //   }
  // });


});