const fs = require("node:fs");
const path = require("node:path");

module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME" });

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value));
  eleventyConfig.addFilter("where", (items, key, value) => {
    return (items || []).filter((item) => item[key] === value);
  });
  eleventyConfig.addFilter("limit", (items, count) => {
    return (items || []).slice(0, count);
  });
  eleventyConfig.addFilter("slugify", (value) => {
    return String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9가-힣]+/g, "-")
      .replace(/(^-|-$)/g, "");
  });

  eleventyConfig.on("eleventy.after", () => {
    const outputDir = path.join(__dirname, "_site");
    fs.writeFileSync(path.join(outputDir, "CNAME"), "www.vanconf.com\n");
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
    templateFormats: ["njk", "md", "html", "txt"]
  };
};
