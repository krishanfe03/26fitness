"user strict";
document.addEventListener('DOMContentLoaded', () => {

   // <========= Header Starts ============>
   const menu = document.querySelector(".menu");
   const menuInner = menu.querySelector(".menu-inner");
   const menuArrow = menu.querySelector(".menu-arrow");
   const burger = document.querySelector(".burger");
   const overlay = document.querySelector(".overlay");

   // Navbar Menu Toggle Function
   function toggleMenu() {
      menu.classList.toggle("is-active");
      overlay.classList.toggle("is-active");
   }

   // Show Mobile Submenu Function
   function showSubMenu(children) {
      subMenu = children.querySelector(".submenu");
      subMenu.classList.add("is-active");
      subMenu.style.animation = "slideLeft 0.35s ease forwards";
      const menuTitle = children.querySelector("i").parentNode.childNodes[0].textContent;
      menu.querySelector(".menu-title").textContent = menuTitle;
      menu.querySelector(".menu-header").classList.add("is-active");
   }

   // Hide Mobile Submenu Function
   function hideSubMenu() {
      subMenu.style.animation = "slideRight 0.35s ease forwards";
      setTimeout(() => {
         subMenu.classList.remove("is-active");
      }, 300);

      menu.querySelector(".menu-title").textContent = "";
      menu.querySelector(".menu-header").classList.remove("is-active");
   }

   // Toggle Mobile Submenu Function
   function toggleSubMenu(e) {
      if (!menu.classList.contains("is-active")) {
         return;
      }
      if (e.target.closest(".menu-dropdown")) {
         const children = e.target.closest(".menu-dropdown");
         showSubMenu(children);
      }
   }

   // Fixed Navbar Menu on Window Resize
   window.addEventListener("resize", () => {
      if (window.innerWidth >= 992) {
         if (menu.classList.contains("is-active")) {
            toggleMenu();
         }
      }
   });

   // Initialize All Event Listeners
   burger.addEventListener("click", toggleMenu);
   overlay.addEventListener("click", toggleMenu);
   menuArrow.addEventListener("click", hideSubMenu);
   menuInner.addEventListener("click", toggleSubMenu);

   // Scroll Animation menu
   let lastScrollTop = 0;
   const header = document.querySelector(".header");

   window.addEventListener("scroll", function () {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

      if (window.innerWidth >= 992) {
         if (scrollTop > lastScrollTop) {
            // Scrolling down
            header.style.transform = "translateY(-100%)";
         } else {
            // Scrolling up
            header.style.transform = "translateY(0)";
         }
      }

      lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
   });
   // <========= Header Ends ============>

   // <========= Progressbar Starts ============>
   const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
         if (entry.isIntersecting) {
            const progressBar = entry.target;
            const targetValue = progressBar.getAttribute("data-progress");
            progressBar.style.width = `${targetValue}%`;
            observer.unobserve(progressBar);
         }
      });
   }, {
      threshold: 0.3
   });

   document.querySelectorAll('.progress-bar').forEach(bar => {
      observer.observe(bar);
   });
   // <========= Progressbar Ends ============>
   //  <========= GSAP Animation Starts ============>
   // gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

   // const scroller = document.querySelector("#smooth-content");

   // const smoother = ScrollSmoother.create({
   //   el: scroller,
   //   smooth: 2,
   //   effects: true,
   //   speed: 0.85,
   //   // normalizeScroll: true,
   //   smoothTouch: 0.1
   // });


   gsap.set(".containergsap .hover-reveal", { yPercent: -50, xPercent: -50 });

   let activeImage;
   gsap.utils.toArray(".containergsap").forEach((el) => {
      let image = el.querySelector(".hover-reveal"),
         setX,
         setY,
         align = (e) => {
            setX(e.clientX);
            setY(e.clientY);
         },
         startFollow = () => document.addEventListener("mousemove", align),
         stopFollow = () => document.removeEventListener("mousemove", align),
         fade = gsap.to(image, {
            autoAlpha: 1,
            ease: "none",
            paused: true,
            onReverseComplete: stopFollow
         });

      // Create a new timeline for the scaling effect outside the event listener
      const scaleTl = gsap.timeline({ paused: true });

      scaleTl.fromTo(
         ".hover-reveal__inner",
         { scale: 0.3 }, // Change the starting scale value to 0.3
         {
            ease: "Expo.easeOut",
            duration: 1,
            scale: 1
         }
      );

      scaleTl.fromTo(
         ".hover-reveal__img",
         { scale: 2.5 },
         {
            ease: "Expo.easeOut",
            duration: 1,
            scale: 1
         },
         0
      );

      el.addEventListener("mouseenter", (e) => {
         fade.play();
         startFollow();
         if (activeImage) {
            // if there's an actively-animating one, we should match its position here
            gsap.set(image, {
               x: gsap.getProperty(activeImage, "x"),
               y: gsap.getProperty(activeImage, "y")
            });
         }
         activeImage = image;
         (setX = gsap.quickTo(image, "x", { duration: 3.25, ease: "expo.out" })),
            (setY = gsap.quickTo(image, "y", { duration: 3.25, ease: "expo.out" }));
         align(e);

         // Play the timeline
         scaleTl.play();
      });

      el.addEventListener("mouseleave", () => {
         fade.reverse();
         scaleTl.reverse(); // Reverse the scaling effect on mouseleave
      });
   });

   // const scaleTl2 = gsap.timeline();

   // scaleTl2.to(".hover-reveal__inner",
   //   { scale: 0.3,
   //     opacity: 0,
   //     ease: 'Power3.easeOut'
   //   });

   // scaleTl2.to(".hover-reveal__img",
   //            {
   //     ease: "Power3.easeOut",
   //     duration: 1.2,
   //     scale: 1.7,
   //   },
   //   0
   // );
   //  <========= GSAP Animation Ends ============>
   // // <========= Scroll to Top Button Starts ============>
   // const scrollToTopBtn = document.querySelector(".scroll-to-top");
   // const rootElement = document.documentElement;

   // function handleScroll() {
   //    const scrollTotal = rootElement.scrollHeight - rootElement.clientHeight;
   //    if (rootElement.scrollTop / scrollTotal > 0.25) {
   //       scrollToTopBtn.classList.add("show");
   //    } else {
   //       scrollToTopBtn.classList.remove("show");
   //    }
   // }

   // document.addEventListener("scroll", handleScroll);
   // scrollToTopBtn.addEventListener("click", () => {
   //    rootElement.scrollTo({
   //       top: 0,
   //       behavior: "smooth",
   //    });
   // });
   // <========= Scroll to Top Button Ends ============>




});
