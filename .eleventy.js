module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/robots.txt": "robots.txt" });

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

  // GitHub Pages project sites are served under /dqd/ rather than the domain root.
  // Prefix root-relative HTML asset/navigation URLs at build time while leaving
  // absolute URLs (https://...) and protocol-relative URLs (//...) untouched.
  eleventyConfig.addTransform("github-pages-dqd-prefix", function (content) {
    if (!this.page.outputPath || !this.page.outputPath.endsWith(".html")) {
      return content;
    }

    return content.replace(
      /\b(href|src|action)=("|')\/(?!\/|dqd\/)/g,
      "$1=$2/dqd/"
    );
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
