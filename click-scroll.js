//jquery-click-scroll
//by syamsul'isul' Arifin
// Guarded for pages without #section_N anchors (homepage only should load this).

var sectionArray = [1, 2, 3, 4, 5];

$.each(sectionArray, function(index, value){
  var $section = $('#' + 'section_' + value);
  if (!$section.length) return;

  $(document).scroll(function(){
    var offset = $section.offset();
    if (!offset) return;
    var offsetSection = offset.top - 94;
    var docScroll = $(document).scrollTop();
    var docScroll1 = docScroll + 1;

    if ( docScroll1 >= offsetSection ){
      $('.navbar-nav .nav-item .nav-link').removeClass('active');
      $('.navbar-nav .nav-item .nav-link:link').addClass('inactive');
      $('.navbar-nav .nav-item .nav-link').eq(index).addClass('active');
      $('.navbar-nav .nav-item .nav-link').eq(index).removeClass('inactive');
    }
  });

  $('.click-scroll').eq(index).click(function(e){
    var offset = $section.offset();
    if (!offset) return;
    var offsetClick = offset.top - 94;
    e.preventDefault();
    $('html, body').animate({
      'scrollTop': offsetClick
    }, 300);
  });
});

$(document).ready(function(){
  if (!$('#section_1').length) return;
  $('.navbar-nav .nav-item .nav-link:link').addClass('inactive');
  $('.navbar-nav .nav-item .nav-link').eq(0).addClass('active');
  $('.navbar-nav .nav-item .nav-link:link').eq(0).removeClass('inactive');
});
