// דרך הידיים — קוד בסיסי

// מסמנים שהדפדפן מריץ JavaScript (אחרת כל התוכן מוצג מיד)
document.documentElement.classList.remove('no-js');

// הופעה עדינה של חלקי העמוד בזמן הגלילה.
// מי שהגדיר "הפחתת תנועה" יראה הכול מיד, בלי אנימציה.
(function () {
  var items = document.querySelectorAll('.fade-in');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (el) { observer.observe(el); });
})();
