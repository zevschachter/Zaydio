/* After signing up, the form returns here with ?signedup=1 */
if (location.search.indexOf("signedup=1") !== -1) {
  var signupBox = document.querySelector(".blog-signup");
  if (signupBox) { signupBox.querySelector(".blog-signup-success").hidden = false; signupBox.classList.add("is-success"); }
}
/* Blog index: topic chips + "Show more" (9 posts on phones, 12 on wider screens).
   Every post stays in the HTML (good for search and for no-JS visitors); this
   script only hides the ones past the current batch. Topics come from each
   card's .blog-card-tag, so new cards need no extra setup; Dictionary cards
   carry data-series="dictionary". */
(function () {
  var list = document.querySelector(".blog-post-list");
  var box = document.querySelector(".blog-topics");
  var more = document.querySelector(".blog-more");
  if (!list || !box || !more) return;
  var items = Array.prototype.filter.call(list.children, function (li) {
    return li.classList.contains("blog-post-card");
  });
  var mq = window.matchMedia("(min-width: 640px)");
  var wide = window.matchMedia("(min-width: 900px)");
  function batch() { return mq.matches ? 12 : 9; }
  var pages = 1;
  var topic = "";
  // On wide screens the newest post is a full-width feature card, so one more
  // post is shown to keep the rows of three complete.
  function limit() { return batch() * pages + (!topic && wide.matches ? 1 : 0); }
  function tagOf(li) {
    var t = li.querySelector(".blog-card-tag");
    return t ? t.textContent.trim() : "";
  }
  var chips = box.querySelector(".blog-topic-chips");
  var counts = {};
  items.forEach(function (li) { var t = tagOf(li); if (t) counts[t] = (counts[t] || 0) + 1; });
  function addChip(label, value) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "blog-chip";
    b.textContent = label;
    b.setAttribute("data-topic", value);
    b.setAttribute("aria-pressed", value === "" ? "true" : "false");
    chips.appendChild(b);
  }
  addChip(box.getAttribute("data-all"), "");
  if (items.some(function (li) { return li.getAttribute("data-series") === "dictionary"; })) {
    addChip(box.getAttribute("data-series-label"), "series:dictionary");
  }
  Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; })
    .forEach(function (t) { addChip(t, t); });
  box.hidden = false;

  function matches(li) {
    if (!topic) return true;
    if (topic === "series:dictionary") return li.getAttribute("data-series") === "dictionary";
    return tagOf(li) === topic;
  }
  // The newest post (first in the list) becomes the feature card when no topic is picked.
  function feature() {
    items.forEach(function (li) {
      li.classList.remove("is-featured");
      li.removeAttribute("data-new");
      var img = li.querySelector(".blog-card-img img");
      if (img && img.getAttribute("data-card")) { img.setAttribute("src", img.getAttribute("data-card")); img.removeAttribute("data-card"); }
    });
    if (topic || !items.length) return;
    var first = items[0];
    first.classList.add("is-featured");
    var label = box.getAttribute("data-new-label");
    if (label) first.setAttribute("data-new", label);
    var art = first.querySelector(".blog-card-img img");
    var src = art && art.getAttribute("src");
    if (src && /-card\.webp$/.test(src)) {
      art.setAttribute("data-card", src);
      art.setAttribute("src", src.replace(/-card\.webp$/, ".jpg"));
    }
  }
  function render() {
    var n = 0, total = 0, shown = limit();
    items.forEach(function (li) {
      var m = matches(li);
      if (m) total++;
      var visible = m && n < shown;
      if (visible) n++;
      li.hidden = !visible;
    });
    more.hidden = total <= shown;
    feature();
  }
  function press(btn) {
    Array.prototype.forEach.call(chips.children, function (c) {
      c.setAttribute("aria-pressed", c === btn ? "true" : "false");
    });
  }
  chips.addEventListener("click", function (e) {
    var b = e.target.closest(".blog-chip");
    if (!b) return;
    topic = b.getAttribute("data-topic");
    pages = 1;
    press(b);
    render();
    try {
      history.replaceState(null, "", topic ? "#topic=" + encodeURIComponent(topic) : location.pathname + location.search);
    } catch (_) { /* ignore */ }
  });
  more.addEventListener("click", function () {
    var before = items.filter(function (li) { return !li.hidden; }).length;
    pages += 1;
    render();
    var next = items.filter(function (li) { return !li.hidden; })[before];
    var link = next && next.querySelector("h2 a");
    if (link) link.focus();
  });
  // #topic=... in the address picks a topic: on load, and when a link on the
  // page (the Dictionary band's "See the whole series") changes it.
  function fromHash(scroll) {
    var m = location.hash.match(/topic=([^&]+)/);
    if (!m) return;
    var want = decodeURIComponent(m[1]);
    var btn = Array.prototype.find.call(chips.children, function (c) { return c.getAttribute("data-topic") === want; });
    if (!btn) return;
    topic = want; pages = 1; press(btn);
    if (scroll) { render(); box.scrollIntoView({ block: "start" }); }
  }
  fromHash(false);
  window.addEventListener("hashchange", function () { fromHash(true); });
  if (wide.addEventListener) wide.addEventListener("change", render);
  render();
})();
