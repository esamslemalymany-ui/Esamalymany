/* =====================================
   ESAM ALYMANI
   JAVASCRIPT FUNCTIONS
===================================== */


/* 1. الساعة والتاريخ */

function updateClock() {

    const now = new Date();

    let time = now.toLocaleTimeString("ar-YE", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    let date = now.toLocaleDateString("ar-YE", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });

    document.getElementById("clock").textContent = time;

    document.getElementById("date").textContent = date;

}

updateClock();

setInterval(updateClock, 1000);


/* 2. الوضع الليلي والنهاري */

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {

        themeBtn.textContent = "☀️";

        localStorage.setItem("theme", "light");

    } else {

        themeBtn.textContent = "🌙";

        localStorage.setItem("theme", "dark");

    }

});


/* حفظ الوضع المختار */

if (localStorage.getItem("theme") === "light") {

    document.body.classList.add("light");

    themeBtn.textContent = "☀️";

}


/* 3. القائمة الجانبية للهاتف */

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

    menuBtn.textContent =
        navbar.classList.contains("active") ? "✕" : "☰";

});


/* إغلاق القائمة بعد اختيار قسم */

document.querySelectorAll(".navbar a").forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


/* 4. زر العودة إلى الأعلى */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});


backToTop.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* 5. نموذج التواصل */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert(
        "شكراً لتواصلك!\n\n" +
        "تم إدخال بيانات الرسالة بنجاح.\n" +
        "ملاحظة: النموذج تجريبي ولا يرسل الرسائل فعلياً."
    );

    contactForm.reset();

});


/* 6. تأثير ظهور الأقسام عند التمرير */

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.1

});


document.querySelectorAll(".section").forEach(function(section) {

    section.style.opacity = "0";

    section.style.transform = "translateY(30px)";

    section.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(section);

});


/* 7. رسالة ترحيبية في وحدة التحكم */

console.log(
    "%c ESAM ALYMANI ",
    "background:#0077ff;color:white;font-size:25px;padding:10px;"
);

console.log(
    "Welcome to my personal website - Information Technology Student"
);