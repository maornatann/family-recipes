// דרך הידיים — עמוד מתכון
// הכתובת: recipe.html?id=...  (ה־id מתוך content/recipes.js)
// הסיפור מופיע לפני המצרכים והוראות ההכנה.

(function () {
  var F = window.FAMILY;
  var main = document.getElementById('main');
  var recipe = F.findRecipe(F.param('id'));

  if (!recipe) {
    F.notFound(main, 'ייתכן שהקישור אינו נכון, או שהמתכון הזה עוד לא נוסף.');
    return;
  }

  var person = F.findPerson(recipe.personId);
  document.title = recipe.title + ' — דרך הידיים';

  // ---------- שביל ניווט ----------
  var crumbs = [{ text: 'כל המתכונים', href: F.url('recipes.html') }];
  if (person) crumbs.push({ text: person.name, href: F.url('person.html', { id: person.id }) });
  crumbs.push({ text: recipe.title });
  main.appendChild(F.breadcrumb(crumbs));

  // ---------- כותרת ----------
  var header = F.el('header', 'page-header fade-in');
  header.appendChild(F.el('h1', null, recipe.title));
  if (person) {
    var byline = F.el('p', 'recipe-byline', 'מתכון של ');
    byline.appendChild(F.link(F.url('person.html', { id: person.id }), person.name));
    header.appendChild(byline);
  }
  if (recipe.summary) header.appendChild(F.el('p', 'lead', recipe.summary));
  main.appendChild(header);

  main.appendChild(F.divider());

  // ---------- הסיפור (לפני המצרכים) ----------
  F.section(main, 'story-title', 'הסיפור', '', function (body) {
    var hasPhoto = recipe.photo && (recipe.photo.src || F.isDemo);
    var wrap = F.el('div', 'recipe-story' + (hasPhoto ? '' : ' no-photo'));
    var text = F.el('div', 'recipe-story-text');
    if (F.list(recipe.story).length) {
      F.paragraphs(text, recipe.story);
    } else {
      text.appendChild(F.emptyNote('הסיפור שמאחורי המתכון יתווסף כאן בקרוב.'));
    }
    wrap.appendChild(text);
    if (hasPhoto) wrap.appendChild(F.photo(recipe.photo, recipe.title));
    body.appendChild(wrap);
  });

  main.appendChild(F.divider());

  // ---------- מצרכים והכנה ----------
  var recipeBody = F.el('div', 'recipe-body section fade-in');

  // מצרכים
  var ingredientsCol = F.el('section', 'ingredients');
  ingredientsCol.setAttribute('aria-labelledby', 'ingredients-title');
  var h2i = F.el('h2', null, 'המצרכים');
  h2i.id = 'ingredients-title';
  ingredientsCol.appendChild(h2i);

  var meta = [];
  if (recipe.servings) meta.push(['כמות:', recipe.servings]);
  if (recipe.time) meta.push(['זמן הכנה:', recipe.time]);
  if (meta.length) {
    var dl = F.el('dl', 'recipe-meta');
    meta.forEach(function (pair) {
      var row = F.el('div');
      row.appendChild(F.el('dt', null, pair[0]));
      row.appendChild(F.el('dd', null, pair[1]));
      dl.appendChild(row);
    });
    ingredientsCol.appendChild(dl);
  }

  var ingredients = F.list(recipe.ingredients);
  if (ingredients.length) {
    var currentList = null;
    ingredients.forEach(function (item) {
      if (typeof item === 'string') {
        if (!currentList) {
          currentList = F.el('ul');
          ingredientsCol.appendChild(currentList);
        }
        currentList.appendChild(F.el('li', null, item));
      } else {
        // קבוצת מצרכים עם כותרת
        if (item.title) ingredientsCol.appendChild(F.el('h3', null, item.title));
        var ul = F.el('ul');
        F.list(item.items).forEach(function (text) { ul.appendChild(F.el('li', null, text)); });
        ingredientsCol.appendChild(ul);
        currentList = null;
      }
    });
  } else {
    ingredientsCol.appendChild(F.emptyNote('המצרכים יתווספו כאן בקרוב.'));
  }
  recipeBody.appendChild(ingredientsCol);

  // אופן ההכנה
  var stepsCol = F.el('section');
  stepsCol.setAttribute('aria-labelledby', 'steps-title');
  var h2s = F.el('h2', null, 'אופן ההכנה');
  h2s.id = 'steps-title';
  stepsCol.appendChild(h2s);
  var steps = F.list(recipe.steps);
  if (steps.length) {
    var ol = F.el('ol', 'steps');
    steps.forEach(function (text) { ol.appendChild(F.el('li', null, text)); });
    stepsCol.appendChild(ol);
  } else {
    stepsCol.appendChild(F.emptyNote('שלבי ההכנה יתווספו כאן בקרוב.'));
  }
  recipeBody.appendChild(stepsCol);

  main.appendChild(recipeBody);

  // ---------- הערות (רק אם יש) ----------
  if (F.list(recipe.notes).length) {
    F.section(main, 'notes-title', 'הערות', '', function (body) {
      var box = F.el('div', 'recipe-notes');
      F.paragraphs(box, recipe.notes);
      body.appendChild(box);
    });
  }

  // ---------- קישורי חזרה ----------
  var back = F.el('ul', 'back-links');
  if (person) {
    var li1 = F.el('li');
    li1.appendChild(F.link(F.url('person.html', { id: person.id }), 'לעמוד של ' + person.name));
    back.appendChild(li1);
  }
  var li2 = F.el('li');
  li2.appendChild(F.link(F.url('recipes.html'), 'לכל המתכונים'));
  back.appendChild(li2);
  main.appendChild(back);
})();
