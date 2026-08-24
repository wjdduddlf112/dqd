const ko = require("./ko/archive.json");
const en = require("./en/archive.json");

function normalize(items, locale) {
  return items.map((item) => ({
    ...item,
    locale,
    permalink: locale === "ko" ? `/archive/${item.slug}/` : `/en/archive/${item.slug}/`
  }));
}

module.exports = [...normalize(ko.items, "ko"), ...normalize(en.items, "en")];
