(function () {
  var lists = document.querySelectorAll("[data-news-list]");
  if (!lists.length || !Array.isArray(window.NSSSE_NEWS)) return;

  function safeLink(value) {
    var link = String(value || "").trim();
    if (!link) return "";
    if (/^(https?:\/\/|mailto:)/i.test(link)) return link;
    if (/^[a-z][a-z0-9+.-]*:/i.test(link) || link.indexOf("//") === 0) return "";
    return link;
  }

  function formatDate(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ""));
    if (!match) return String(value || "");
    return match[1] + "/" + match[2] + "/" + match[3];
  }

  // Keep the order written in news.js, so a new item placed at the top appears first.
  var items = window.NSSSE_NEWS.map(function (item) {
    return item || {};
  });

  function createItem(item) {
    var article = document.createElement("article");
    article.className = "news-item";

    if (item.date) {
      var time = document.createElement("time");
      time.className = "news-date mono";
      time.dateTime = item.date;
      time.textContent = formatDate(item.date);
      article.appendChild(time);
    }

    if (item.title) {
      var title = document.createElement("h3");
      title.className = "news-title";
      title.textContent = item.title;
      article.appendChild(title);
    }

    if (item.content) {
      var content = document.createElement("p");
      content.className = "news-content";
      content.textContent = item.content;
      article.appendChild(content);
    }

    var href = safeLink(item.link);
    if (href) {
      var link = document.createElement("a");
      link.className = "news-link";
      link.href = href;
      link.textContent = (item.linkText || "查看詳情") + " →";
      if (/^https?:\/\//i.test(href)) {
        link.target = "_blank";
        link.rel = "noopener";
      }
      article.appendChild(link);
    }

    return article;
  }

  lists.forEach(function (list) {
    var limit = parseInt(list.getAttribute("data-news-limit"), 10);
    var shown = limit > 0 ? items.slice(0, limit) : items;
    list.replaceChildren();

    if (!shown.length) {
      var empty = document.createElement("p");
      empty.className = "news-empty";
      empty.textContent = "目前沒有最新資訊。";
      list.appendChild(empty);
      return;
    }

    shown.forEach(function (item) {
      list.appendChild(createItem(item));
    });

    var more = document.querySelector("[data-news-more]");
    if (more && limit > 0) {
      more.hidden = items.length <= limit;
    }
  });
})();
