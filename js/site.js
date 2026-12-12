// דרך הידיים — כלים משותפים לכל העמודים
// טוען את התוכן (אמיתי, או הדגמה במצב בדיקה) ובונה רכיבים חוזרים.
// כל הטקסט מוכנס כטקסט רגיל (textContent), כך שתוכן לא יכול לשבור את העמוד.

(function () {
  var F = window.FAMILY = window.FAMILY || {};
  var params = new URLSearchParams(window.location.search);

  // מצב בדיקה: רק כשמוסיפים ?demo לכתובת
  F.isDemo = params.has('demo');
  F.param = function (name) { return params.get(name); };

  var source = F.isDemo ? (F.demo || {}) : F;
  F.data = {
    people: (source.people || []).filter(function (p) { return p && p.id && p.name; }),
    recipes: (source.recipes || []).filter(function (r) { return r && r.id && r.title; })
  };

  F.findPerson = function (id) {
    return F.data.people.find(function (p) { return p.id === id; }) || null;
  };

  F.findRecipe = function (id) {
    return F.data.recipes.find(function (r) { return r.id === id; }) || null;
  };

  F.recipesOf = function (personId) {
    return F.data.recipes.filter(function (r) { return r.personId === personId; });
  };

  // כתובת לעמוד באתר. במצב בדיקה הכתובת שומרת על ?demo
  F.url = function (page, query) {
    var q = new URLSearchParams(query || {});
    if (F.isDemo) q.set('demo', '');
    var s = q.toString();
    return page + (s ? '?' + s : '');
  };

  // ---------- עזרים לבניית רכיבים ----------
  F.el = function (tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  };

  F.link = function (href, text, className) {
    var a = F.el('a', className, text);
    a.href = href;
    return a;
  };

  // הופך ערך (טקסט או רשימה) לרשימה, בלי פריטים ריקים
  F.list = function (value) {
    if (!value) return [];
    var arr = Array.isArray(value) ? value : [value];
    return arr.filter(function (v) { return v && (typeof v !== 'string' || v.trim()); });
  };

  F.paragraphs = function (parent, value) {
    F.list(value).forEach(function (text) { parent.appendChild(F.el('p', null, text)); });
  };

  // תמונה במסגרת אלבום. אם אין תמונה, מוצגת מסגרת ריקה
  // (ובמצב בדיקה — אזור ניטרלי עם הכיתוב "תמונה זמנית")
  F.photo = function (photo, fallbackAlt) {
    photo = typeof photo === 'string' ? { src: photo } : (photo || {});
    var figure = F.el('figure', 'album-photo');
    if (photo.src) {
      var img = F.el('img');
      img.src = photo.src;
      img.alt = photo.alt || fallbackAlt || '';
      img.loading = 'lazy';
      figure.appendChild(img);
    } else {
      var placeholder = F.el('div', 'photo-placeholder');
      if (F.isDemo) {
        placeholder.textContent = 'תמונה זמנית';
      } else {
        placeholder.classList.add('photo-placeholder--empty');
        placeholder.setAttribute('aria-hidden', 'true');
      }
      figure.appendChild(placeholder);
    }
    if (photo.caption) figure.appendChild(F.el('figcaption', null, photo.caption));
    return figure;
  };

  F.emptyNote = function (text) {
    return F.el('p', 'empty-note', text);
  };

  F.divider = function () {
    var d = F.el('div', 'divider');
    d.setAttribute('aria-hidden', 'true');
    d.appendChild(F.el('span'));
    return d;
  };

  // אזור בעמוד עם כותרת. fill ממלא את התוכן ומחזיר false אם אין מה להציג,
  // ואז מוצגת הערה עדינה במקום.
  F.section = function (parent, id, title, emptyText, fill) {
    var section = F.el('section', 'section fade-in');
    section.setAttribute('aria-labelledby', id);
    var h2 = F.el('h2', null, title);
    h2.id = id;
    section.appendChild(h2);
    var body = F.el('div');
    section.appendChild(body);
    if (fill(body) === false) body.appendChild(F.emptyNote(emptyText));
    parent.appendChild(section);
    return section;
  };

  // שביל ניווט: [{ text, href }]. הפריט האחרון הוא העמוד הנוכחי
  F.breadcrumb = function (items) {
    var nav = F.el('nav', 'breadcrumb');
    nav.setAttribute('aria-label', 'מיקום באתר');
    var ol = F.el('ol');
    items.forEach(function (item, i) {
      var li = F.el('li');
      if (item.href && i < items.length - 1) {
        li.appendChild(F.link(item.href, item.text));
      } else {
        li.textContent = item.text;
        li.setAttribute('aria-current', 'page');
      }
      ol.appendChild(li);
    });
    nav.appendChild(ol);
    return nav;
  };

  // כרטיס מתכון לרשימות
  F.recipeCard = function (recipe) {
    var li = F.el('li');
    var a = F.link(F.url('recipe.html', { id: recipe.id }), null, 'recipe-card');
    a.appendChild(F.el('span', 'recipe-card-title', recipe.title));
    if (recipe.summary) a.appendChild(F.el('span', 'recipe-card-summary', recipe.summary));
    li.appendChild(a);
    return li;
  };

  F.recipeList = function (recipes) {
    var ul = F.el('ul', 'recipe-list');
    recipes.forEach(function (r) { ul.appendChild(F.recipeCard(r)); });
    return ul;
  };

  // הודעה כשהעמוד המבוקש לא נמצא
  F.notFound = function (parent, text) {
    document.title = 'העמוד לא נמצא — דרך הידיים';
    var box = F.el('div', 'empty-state');
    box.style.marginBlock = 'var(--space-l)';
    var frame = F.el('div', 'empty-frame');
    frame.setAttribute('aria-hidden', 'true');
    box.appendChild(frame);
    var h1 = F.el('h1', 'empty-title', 'העמוד לא נמצא');
    box.appendChild(h1);
    box.appendChild(F.el('p', 'muted', text));
    var back = F.el('p');
    back.appendChild(F.link(F.url('index.html'), 'חזרה לעמוד הבית'));
    box.appendChild(back);
    parent.appendChild(box);
  };

  // ---------- מצב בדיקה ----------
  if (F.isDemo) {
    // פס עליון שמזכיר שהתוכן הוא הדגמה
    var banner = F.el('div', 'demo-banner', 'מצב בדיקה: כל התוכן בעמוד הוא הדגמה ניטרלית בלבד');
    banner.setAttribute('role', 'note');
    var nav = document.querySelector('.site-nav');
    if (nav) nav.parentNode.insertBefore(banner, nav);

    // הקישורים הקבועים בעמוד שומרים על מצב הבדיקה
    document.querySelectorAll('a[href]').forEach(function (a) {
      var href = a.getAttribute('href');
      var match = /^([\w-]+\.html)(?:\?(.*))?$/.exec(href);
      if (match) a.setAttribute('href', F.url(match[1], new URLSearchParams(match[2] || '')));
    });
  }
})();
