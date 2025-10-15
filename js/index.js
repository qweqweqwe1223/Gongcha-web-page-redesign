$(function () {
  $('.section01').each(function () {
    const $win = $(window),
      $section = $(this);

    let headerOffsetTop = $section.offset().top;
    // console.log(headerOffsetTop)

    $win.on('scroll', function () {
      let scrollTop = $win.scrollTop();
      // console.log(scrollTop)


      if (scrollTop > headerOffsetTop) {
        $('header').addClass('scrolldown')
      } else {
        $('header').removeClass('scrolldown')
      }
      
    })
  })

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

 const $slideList = $('.slide_list');
    const $slides = $('.slide');
    const slideCount = $slides.length;
    const slideWidth = $slides.width(); 

    let currentIndex = 0;

 
    $('.sec02_next').on('click', function() {
      if (currentIndex < slideCount - 1) {
        currentIndex++;
        $slideList.css('transform', `translateX(-${slideWidth * currentIndex}px)`);
      }
    });


    $('.sec02_prev').on('click', function() {
      if (currentIndex > 0) {
        currentIndex--;
        $slideList.css('transform', `translateX(-${slideWidth * currentIndex}px)`);
      }
    });

  const img = document.querySelector('.parallax-img');
  const strength = 20; // 이동 강도 (클수록 많이 움직임)

  document.addEventListener('mousemove', (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX - innerWidth / 2) / innerWidth * strength;
    const y = (e.clientY - innerHeight / 2) / innerHeight * strength;

    img.style.transform = `translate(${x}px, ${y}px)`;
  });
})


/* // 글씨 올라오는 거
const animateFade = (entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate({
        opacity: [0, 1],
        translate: ['0 4rem', 0]
      },
      {duration: 1000,
        easing: 'ease',
        fill: 'forwards'
      }
    );

    // 부드럽게 한번 표시되었다면 관찰 중지
    obs.unobserve(entry.target) //한번 실행되면 더이상 감지하지 않음.
    }
  })
}

//관찰설정
const fadeObserver = new IntersectionObserver(animateFade);

//.fadeIn을 관찰하도록 지시
const fadeElements = document.querySelectorAll('.fadeIn');
fadeElements.forEach((fadeElement) => {
  fadeObserver.observe(fadeElement)
})
 */


