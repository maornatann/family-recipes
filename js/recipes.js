// דרך הידיים — אינדקס כל המתכונים
// המתכונים מסודרים לפי האנשים, באותו סדר שבו הם מופיעים ב־content/people.js.

(function () {
  var F = window.FAMILY;
  var index = document.getElementById('recipes-index');
  var empty = document.getElementById('recipes-empty');
  if (!index || !empty) return;

  var recipes = F.data.recipes;
  if (!recipes.length) return;

  var shown = {};

  F.data.people.forEach(function (person) {
    var own = F.recipesOf(person.id);
    if (!own.length) return;
    own.forEach(function (r) { shown[r.id] = true; });
    index.appendChild(group(person, own));
  });

  // מתכונים שעוד לא שויכו לאף אדם
  var others = recipes.filter(function (r) { return !shown[r.id]; });
  if (others.length) index.appendChild(group(null, others));

  index.hidden = false;
  empty.hidden = true;

  function group(person, list) {
    var section = F.el('section', 'recipes-group fade-in');
    var header = F.el('div', 'recipes-group-header');
    var h2 = F.el('h2');
    if (person) {
      h2.appendChild(F.link(F.url('person.html', { id: person.id }), person.name));
    } else {
      h2.textContent = 'מתכונים נוספים';
    }
    header.appendChild(h2);
    if (person && person.relation) header.appendChild(F.el('span', 'muted', person.relation));
    section.appendChild(header);
    section.appendChild(F.recipeList(list));
    return section;
  }
})();
