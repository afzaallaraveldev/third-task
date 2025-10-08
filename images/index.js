  const header = document.querySelector("header");
        const navbar = document.querySelector("nav.navbar");

        window.addEventListener("scroll", () => {
            const scrollY = window.scrollY;
            const headerHeight = header.offsetHeight;

            // Parallax-like slow upward movement of header
            const moveDistance = scrollY / 8; // Slow it down (increase divisor for slower)
            if (scrollY < headerHeight * 2) {
                header.style.transform = `translateY(-${moveDistance}px)`;
                header.style.opacity = `${1 - scrollY / (headerHeight * 1.2)}`; // Adjust fade speed
            }

            // Fix navbar when header is scrolled out
            if (scrollY >= headerHeight) {
                navbar.classList.add("fixed-top", "navbar-shadow");
                document.body.classList.add("navbar-fixed-padding");
            } else {
                navbar.classList.remove("fixed-top", "navbar-shadow");
                document.body.classList.remove("navbar-fixed-padding");
            }
        });