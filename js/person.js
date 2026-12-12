// דרך הידיים — עמוד אישי של סבא או סבתא
// הכתובת: person.html?id=...  (ה־id מתוך content/people.js)
// כל חלק שעוד אין לו תוכן מציג הערה עדינה במקום.

(function () {
  var F = window.FAMILY;
  var main = document.getElementById('main');
  var person = F.findPerson(F.param('id'));

  if (!person) {
    F.notFound(main, 'ייתכן שהקישור אינו נכון, או שהעמוד הזה עוד לא נוסף.');
    return;
  }

  document.title = person.name + ' — דרך הידיים';

  main.appendChild(F.breadcrumb([
    { text: 'הסבים והסבתות', href: F.url('index.html') },
    { text: person.name }
  ]));

  // ---------- פתיחה: דיוקן, שם, קרבה ושנים ----------
  var hero = F.el('header', 'person-hero fade-in');
  hero.appendChild(F.photo({ src: person.portrait, alt: person.portraitAlt }, person.name));
  var heroText = F.el('div');
  if (person.relation) heroText.appendChild(F.el('p', 'section-label', person.relation));
  heroText.appendChild(F.el('h1', 'person-title', person.name));
  if (person.years) heroText.appendChild(F.el('p', 'person-years', person.years));
  hero.appendChild(heroText);
  main.appendChild(hero);

  main.appendChild(F.divider());

  // ---------- היכרות ----------
  F.section(main, 'about-title', 'היכרות', 'דברי ההיכרות יתווספו כאן בקרוב.', function (body) {
    if (!F.list(person.about).length) return false;
    F.paragraphs(body, person.about);
  });

  // ---------- תמונות מהאלבום ----------
  F.section(main, 'photos-title', 'מהאלבום', 'התמונות יתווספו כאן בקרוב.', function (body) {
    var photos = F.list(person.photos);
    if (!photos.length) return false;
    var ul = F.el('ul', 'gallery wide');
    photos.forEach(function (photo) {
      var li = F.el('li');
      li.appendChild(F.photo(photo));
      ul.appendChild(li);
    });
    body.appendChild(ul);
  });

  // ---------- סיפורים ----------
  F.section(main, 'stories-title', 'סיפורים', 'הסיפורים יתווספו כאן בקרוב.', function (body) {
    var stories = F.list(person.stories).filter(function (s) {
      return s.title || F.list(s.paragraphs).length;
    });
    if (!stories.length) return false;
    stories.forEach(function (story) {
      var article = F.el('article', 'story');
      if (story.title) article.appendChild(F.el('h3', null, story.title));
      F.paragraphs(article, story.paragraphs);
      body.appendChild(article);
    });
  });

  // ---------- מתכונים ----------
  F.section(main, 'recipes-title', 'מתכונים', 'המתכונים יתווספו כאן בקרוב.', function (body) {
    var recipes = F.recipesOf(person.id);
    if (!recipes.length) return false;
    body.appendChild(F.recipeList(recipes));
  });

  // ---------- קישורי חזרה ----------
  var back = F.el('ul', 'back-links');
  var li1 = F.el('li');
  li1.appendChild(F.link(F.url('index.html'), 'חזרה לכל הסבים והסבתות'));
  var li2 = F.el('li');
  li2.appendChild(F.link(F.url('recipes.html'), 'לכל המתכונים'));
  back.appendChild(li1);
  back.appendChild(li2);
  main.appendChild(back);
})();
