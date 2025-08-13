

export default function(eleventyConfig) {

	return {
		dir: {
			input: "src",
			includes: "_includes",
	    	layouts: "_layouts",
		},
		markdownTemplateEngine: "njk",
		htmlTemplateEngine: "njk",
		templateFormats: ["html", "njk"],
	}
}