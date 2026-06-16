$(function () {

    /* =============================================
       1. 네비게이션 서브메뉴 슬라이드
    ============================================= */
    $('.navi > li').mouseover(function () {
        $(this).find('.submenu').stop().slideDown(250);
    });
    $('.navi > li').mouseout(function () {
        $(this).find('.submenu').stop().slideUp(200);
    });


    /* =============================================
       2. 이미지 슬라이드 (자동 순환)
    ============================================= */
    var currentSlide = 0;
    var totalSlides = 3;
    var slideWidth = 1200;
    var isAnimating = false;

    function goToSlide(index) {
        if (isAnimating) return;
        isAnimating = true;
        currentSlide = index;
        $('.slidelist').stop().animate(
            { marginLeft: -slideWidth * currentSlide },
            600,
            function () { isAnimating = false; }
        );
        $('.dot').removeClass('active');
        $('.dot').eq(currentSlide).addClass('active');
    }

    var slideTimer = setInterval(function () {
        var next = (currentSlide + 1) % totalSlides;
        goToSlide(next);
    }, 3500);

    $('.dot').click(function () {
        clearInterval(slideTimer);
        goToSlide($(this).index());
        slideTimer = setInterval(function () {
            var next = (currentSlide + 1) % totalSlides;
            goToSlide(next);
        }, 3500);
    });


    /* =============================================
       3. 탭메뉴 (공지사항 / 갤러리)
    ============================================= */
    var $tabmenu = $('.tabmenu');
    var $header = $('<div class="tab-header"></div>');
    $tabmenu.prepend($header);

    $tabmenu.children('li').each(function (i) {
        var label = $(this).children('a').text();
        var isActive = $(this).hasClass('active');
        var $btn = $('<a class="tab-btn" href="#">' + label + '</a>');
        if (isActive) $btn.addClass('active');
        $header.append($btn);
    });

    $tabmenu.children('li').each(function () {
        if (!$(this).hasClass('active')) {
            $(this).children('div').hide();
        }
    });

    $('.tab-btn').click(function (e) {
        e.preventDefault();
        var idx = $(this).index();

        $('.tab-btn').removeClass('active');
        $(this).addClass('active');

        $tabmenu.children('li').each(function (i) {
            if (i === idx) {
                $(this).addClass('active');
                $(this).children('div').show();
            } else {
                $(this).removeClass('active');
                $(this).children('div').hide();
            }
        });
    });


    /* =============================================
       4. 레이어 팝업
    ============================================= */
    $('.notice li:first a').click(function (e) {
        e.preventDefault();
        $('#layer').addClass('active');
    });

    $('.btn').click(function () {
        $('#layer').removeClass('active');
    });

    $('#layer').click(function (e) {
        if ($(e.target).is('#layer')) {
            $('#layer').removeClass('active');
        }
    });

});


    /* =============================================
       2. 바로가기 버튼 클릭
    ============================================= */
    $('.shortcut').click(function(){
        window.open('https://www.youtube.com/@GANGZI1', '_blank');
    });

    $('.githubbtn').click(function(){
        window.open('https://github.com/zlero7', '_blank');
    })

    $('.youtubebtn').click(function(){
        window.open('https://www.youtube.com/@zleroA', '_blank');
    })