// Google Analytics tracking for The Garden Experience.
const measurementId = "G-DJLXKKHJEB";
if (/^G-[A-Z0-9]+$/.test(measurementId)) {
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
    document.head.appendChild(tag);
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("js", new Date());
    gtag("config", measurementId);
}
