"use strict";

// Wrap everything in an IIFE using jQuery
(function ($) {

    // ========= Preloader + AOS helper ===========

    function hidePreloader() {
        var $pre = $('#preloader');   // make sure this ID matches your HTML
        if ($pre.length) {
            $pre.fadeOut('slow', function () {
                $(this).remove();
            });
        }
    }

    // Make AOS init robust: call from multiple places, but only once
    function initAOS() {
        if (!window.AOS || typeof window.AOS.init !== 'function') {
            return;
        }
        if (initAOS._done) return;
        initAOS._done = true;

        window.AOS.init({
            once: true,
        });
    }

    // ========= jQuery DOM Ready ===========
    $(function () {

        // ---------- Preloader normal flow ----------
        $(window).on('load', function () {
            setTimeout(function () {
                hidePreloader();
                // on normal load, initialise AOS
                initAOS();
            }, 1500);
        });

        // ---------- Fallback: ensure preloader disappears even if "load" isn't caught ----------
        setTimeout(function () {
            hidePreloader();
            // also try AOS here in case load handler never fired
            initAOS();
        }, 8000);


        // ========= Aos Animation ===========
        // Set data-aos attributes, then try to init AOS right away
        $(document).ready(function () {
            $('.zoomin').attr({
                "data-aos": "zoom-in",
                "data-aos-duration": "1300"
            });
            $('.fadeup').attr({
                "data-aos": "fade-up",
                "data-aos-duration": "1200"
            });
            $('.fadedown').attr({
                "data-aos": "fade-down",
                "data-aos-duration": "1200"
            });
            $('.fadeleft').attr({
                "data-aos": "fade-left",
                "data-aos-duration": "1200"
            });
            $('.faderight').attr({
                "data-aos": "fade-right",
                "data-aos-duration": "1200"
            });
            $('.flipup').attr({
                "data-aos": "flip-up",
                "data-aos-duration": "1500"
            });
            $('.flipdown').attr({
                "data-aos": "flip-down",
                "data-aos-duration": "1500"
            });
            $('.flipleft').attr({
                "data-aos": "flip-left",
                "data-aos-duration": "1500"
            });
            $('.flipright').attr({
                "data-aos": "flip-right",
                "data-aos-duration": "1500"
            });

            // We also try to init AOS here so it's not tied only to window.load timing
            initAOS();
        });
        // ========= Aos Animation ===========


        // ========= PopUp video ===========
        (function () {
            if ($.fn.magnificPopup) {
                $('.playbtn').magnificPopup({
                    disableOn: 700,
                    type: 'iframe',
                    mainClass: 'mfp-fade',
                    removalDelay: 160,
                    preloader: false,
                    fixedContentPos: false
                });
            }
        })();
        // ========= PopUp video ===========


        // ========= Brand Sliders ===========
        let bradCarousel = document.querySelector('.brand-carousel');
        if (bradCarousel && typeof Swiper === "function") {
            new Swiper(bradCarousel, {
                loop: true,
                speed: 5000,
                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                },
                spaceBetween: 50,
                slidesPerView: 'auto',
            });
        }

        let bradCarouseltwo = document.querySelector('.brand-carouseltwo');
        if (bradCarouseltwo && typeof Swiper === "function") {
            new Swiper(bradCarouseltwo, {
                loop: true,
                speed: 5000,
                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                },
                spaceBetween: 50,
                slidesPerView: 'auto',
            });
        }
        // ========= Brand Sliders ===========


        // ========= Testimonial Sliders ===========
        let bradCarouselShow = document.querySelector('.brad-carousel-show');
        if (bradCarouselShow && typeof Swiper === "function") {
            new Swiper(bradCarouselShow, {
                loop: true,
                speed: 1000,
                autoplay: {
                    delay: 2000,
                    disableOnInteraction: false,
                },
                spaceBetween: 24,
                slidesPerView: 1,
                breakpoints: {
                    1599: { slidesPerView: 1 },
                    1400: { slidesPerView: 1 },
                    1200: { slidesPerView: 1 },
                    992:  { slidesPerView: 1 },
                    768:  { slidesPerView: 1 },
                    578:  { slidesPerView: 1 },
                    375:  { slidesPerView: 1 },
                }
            });
        }

        let categoriesCarousel = document.querySelector('.testimonial_slider');
        let categoriesBtn = document.querySelector('.testimonial_slider_btn');
        if (categoriesCarousel && categoriesBtn && typeof Swiper === "function") {
            new Swiper(categoriesCarousel, {
                loop: true,
                // autoplay: {
                //     delay: 5000,
                //     disableOnInteraction: false,
                // },
                spaceBetween: 0,
                slidesPerView: 1,
                paginationClickable: true,
                navigation: {
                    nextEl: categoriesBtn.querySelector('.ara-next'),
                    prevEl: categoriesBtn.querySelector('.ara-prev'),
                },
            });
        }

        let testimonialCarousel = document.querySelector('.testimonial_two');
        let testimonialBtn = document.querySelector('.testimonial_two_btn');
        if (testimonialCarousel && testimonialBtn && typeof Swiper === "function") {
            new Swiper(testimonialCarousel, {
                loop: true,
                speed: 1200,
                autoplay: {
                    delay: 8000,
                    disableOnInteraction: false,
                },
                spaceBetween: 0,
                slidesPerView: 1,
                paginationClickable: true,
                navigation: {
                    nextEl: testimonialBtn.querySelector('.ara-next'),
                    prevEl: testimonialBtn.querySelector('.ara-prev'),
                },
                pagination: {
                    el: ".swiper-pagination",
                },
            });
        }

        if (typeof Swiper === "function") {
            var swiperThumbs = new Swiper(".mySwiper", {
                slidesPerView: 5,
                freeMode: false,
                watchSlidesProgress: false,
                spaceBetween: 20,
                breakpoints: {
                    1599: { slidesPerView: 5, spaceBetween: 20 },
                    1400: { slidesPerView: 5, spaceBetween: 20 },
                    1200: { slidesPerView: 5, spaceBetween: 20 },
                    992:  { slidesPerView: 5, spaceBetween: 20 },
                    768:  { slidesPerView: 5, spaceBetween: 20 },
                    578:  { slidesPerView: 5, spaceBetween: 20 },
                    375:  { slidesPerView: 5, spaceBetween: 20 },
                },
            });

            new Swiper(".mySwiper2", {
                loop: true,
                speed: 500,
                autoplay: {
                    delay: 2500,
                    disableOnInteraction: false,
                },
                spaceBetween: 0,
                thumbs: {
                    swiper: swiperThumbs,
                },
            });
        }
        // ========= Testimonial Sliders ===========


        // ========= Odometer Init ===========
        $(function () {
            $(".odometer").each(function () {
                var $odometerElement = $(this);

                // Prefer data-odometer-final, fall back to data-counter-value
                var rawValue =
                    $odometerElement.attr("data-odometer-final") ||
                    $odometerElement.attr("data-counter-value") ||
                    "0";

                var elementValue = Number(rawValue);
                if (isNaN(elementValue)) {
                    elementValue = 0;
                }

                // If Odometer library isn't available, just set the number once
                if (typeof Odometer !== "function") {
                    $odometerElement.text(elementValue);
                    return;
                }

                var od = new Odometer({
                    el: $odometerElement[0],
                    value: 0,
                    format: "",
                    theme: "digital"
                });

                var observer = new IntersectionObserver(
                    function (entries) {
                        entries.forEach(function (entry) {
                            if (entry.isIntersecting) {
                                od.update(elementValue);
                                observer.unobserve(entry.target);
                            }
                        });
                    },
                    { threshold: 0.4 }
                );

                observer.observe($odometerElement[0]);
            });
        });
        // ========= Odometer Init ===========


        // ========= Tabs ===========
        $(".tablinks .nav-links").each(function () {
            var targetTab = $(this).closest(".singletab");
            targetTab.find(".tablinks .nav-links").each(function () {
                var navBtn = targetTab.find(".tablinks .nav-links");
                navBtn.click(function () {
                    navBtn.removeClass('active');
                    $(this).addClass('active');
                    var indexNum = $(this).closest("li").index();
                    var tabcontent = targetTab.find(".tabcontents .tabitem");
                    $(tabcontent).removeClass('active');
                    $(tabcontent).eq(indexNum).addClass('active');
                });
            });
        });
        // ========= Tabs ===========


        // ========= Accordion ===========
        $('.accordion-single .header-area').on('click', function () {
            if ($(this).closest(".accordion-single").hasClass("active")) {
                $(this).closest(".accordion-single").removeClass("active");
                $(this).next(".content-area").slideUp();
            } else {
                $(".accordion-single").removeClass("active");
                $(this).closest(".accordion-single").addClass("active");
                $(".content-area").not($(this).next(".content-area")).slideUp();
                $(this).next(".content-area").slideToggle();
            }
        });
        // ========= Accordion ===========

        // ========= Nice Select (optional) ===========
        // if ($.fn.niceSelect) {
        //     $('select').niceSelect();
        // }
        // ========= Nice Select ===========
    });

})(jQuery);
