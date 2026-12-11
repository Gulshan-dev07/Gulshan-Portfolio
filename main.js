// ----- Elements -----
const header = document.querySelector(".header");
const menuIcon = document.querySelector("#menu-icon");
const navlist = document.querySelector(".navlist");
const navLinks = document.querySelectorAll(".navlist a");
const sections = document.querySelectorAll("section");
const EMAIL = "gulshankumar24277@gmail.com";

// ----- 1. Mobile menu: open and close -----
menuIcon.onclick = function () {
    menuIcon.classList.toggle("bx-x");
    navlist.classList.toggle("active");
};

// ----- 2. When the page scrolls -----
window.onscroll = function () {
    // sticky header after 120px
    header.classList.toggle("sticky", window.scrollY > 120);

    // close the mobile menu
    menuIcon.classList.remove("bx-x");
    navlist.classList.remove("active");

    // highlight the nav link of the section you are in
    sections.forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 180) {
            navLinks.forEach(function (link) {
                link.classList.remove("active");
            });
            document.querySelector('.navlist a[href="#' + section.id + '"]').classList.add("active");
        }
    });
};

// ----- 3. Footer year -----
document.getElementById("year").textContent = new Date().getFullYear();

// ----- 4. Copy email button -----
const copyBtn = document.getElementById("copy-email");

copyBtn.onclick = function () {
    navigator.clipboard.writeText(EMAIL);
    copyBtn.textContent = "Copied!";
    setTimeout(function () {
        copyBtn.textContent = "Copy";
    }, 2000);
};

// ----- 5. Contact form: opens Gmail with the message ready to send -----
document.getElementById("contact-form").onsubmit = function (event) {
    event.preventDefault(); // stop the page from reloading

    // read what the visitor typed
    const name = document.getElementById("c-name").value;
    const email = document.getElementById("c-email").value;
    const message = document.getElementById("c-message").value;

    // build the email
    const subject = "Portfolio message from " + name;
    const body = message + "\n\nFrom: " + name + " (" + email + ")";

    // Gmail compose link
    const gmailLink =
        "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

    // open Gmail in a new tab
    const newTab = window.open(gmailLink, "_blank");

    // if the browser blocked the new tab, open Gmail in the same tab
    if (!newTab) {
        window.location.href = gmailLink;
    }
};