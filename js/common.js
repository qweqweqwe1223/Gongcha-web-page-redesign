$(function () {
  

 let hideTimeout;

$('header, .head_downMenu').on('mouseenter', function () {
  $('.head_downMenu').addClass('on').css({
    height: '270px',
  });
  $('header').addClass('on');
  clearTimeout(hideTimeout);
});

$('header, .head_downMenu').on('mouseleave', function () {
  $('.head_downMenu').css({
    height: 0,
  });
  $('header').removeClass('on');

  hideTimeout = setTimeout(function () {
    $('.head_downMenu').removeClass('on');
  }, 300);
});

})