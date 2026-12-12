// דרך הידיים — עמוד הבית
// בונה את דיוקנאות הסבים והסבתות מתוך content/people.js.
// אם הרשימה ריקה, נשאר המצב הריק המעוצב.
// במצב בדיקה (?demo) מוצגים אנשים ניטרליים מתוך js/demo-data.js.

(function () {
  var F = window.FAMILY;
  var grid = document.getElementById('people-grid');
  var empty = document.getElementById('people-empty');
  if (!grid || !empty) return;

  var people = F.data.people;
  if (people.length === 0) return;

  people.forEach(function (person) {
    var li = F.el('li', 'person-card fade-in');
    var a = F.link(F.url('person.html', { id: person.id }), null, 'person-link');

    var figure = F.photo({ src: person.portrait, alt: person.portraitAlt }, person.name);
    var caption = F.el('figcaption');
    caption.appendChild(F.el('span', 'person-name', person.name));
    if (person.relation) caption.appendChild(F.el('span', 'person-relation', person.relation));
    figure.appendChild(caption);

    a.appendChild(figure);
    li.appendChild(a);
    grid.appendChild(li);
  });

  grid.hidden = false;
  empty.hidden = true;
})();
