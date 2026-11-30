const { execSync } = require("node:child_process");

module.exports = function (eleventyConfig) {
  // Copy static files as-is into the output folder.
  eleventyConfig.addPassthroughCopy({
    "src/images": "images",
    "src/CNAME": "CNAME",
  });

  // Rebuild Tailwind CSS on every build so one command handles HTML and CSS.
  eleventyConfig.addWatchTarget("src/source.css");
  eleventyConfig.on("eleventy.before", () => {
    execSync("npx @tailwindcss/cli -i ./src/source.css -o ./docs/publish.css", {
      stdio: "inherit",
    });
  });

  return {
    dir: { input: "src", output: "docs" },
    templateFormats: ["njk"],
  };
};
