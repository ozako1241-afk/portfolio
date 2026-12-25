document.addEventListener("DOMContentLoaded", () => {
    const slides = [...document.querySelectorAll(".hero-slide")];
    const dots = [...document.querySelectorAll(".slide-dot")];
    const menu = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".global-nav");

    // HERO スライドショー
    if (slides.length > 1) {
        let current = 0;
        let timer;

        const show = (i) => {
            current = i;
            slides.forEach((s, n) =>
                s.classList.toggle("is-active", n === i)
            );
            dots.forEach((d, n) =>
                d.classList.toggle("is-active", n === i)
            );
        };

        const start = () => {
            clearInterval(timer);
            timer = setInterval(
                () => show((current + 1) % slides.length),
                6500
            );
        };

        dots.forEach((d, i) => {
            d.addEventListener("click", () => {
                show(i);
                start();
            });
        });

        start();
    }

    // スマホメニュー
    if (menu && nav) {
        menu.addEventListener("click", () => {
            const open = nav.classList.toggle("is-open");
            menu.setAttribute("aria-expanded", String(open));
            menu.setAttribute(
                "aria-label",
                open ? "メニューを閉じる" : "メニューを開く"
            );
        });

        nav.querySelectorAll("a").forEach((a) => {
            a.addEventListener("click", () => {
                nav.classList.remove("is-open");
                menu.setAttribute("aria-expanded", "false");
            });
        });
    }

});