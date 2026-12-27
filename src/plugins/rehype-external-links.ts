interface HastNode {
	type: string;
	tagName?: string;
	properties?: Record<string, unknown>;
	children?: HastNode[];
}

const EXTERNAL_URL = /^(?:https?:)?\/\//i;

/**
 * Opens external Markdown links in a new tab.
 *
 * Internal links and non-web links (mailto:, tel:, #anchors) keep their
 * default behaviour, matching the rest of the site.
 */
export default function rehypeExternalLinks() {
	return (tree: HastNode) => {
		const visit = (node: HastNode) => {
			if (node.type === "element" && node.tagName === "a" && node.properties) {
				const { properties } = node;
				const { href } = properties;

				if (typeof href === "string" && EXTERNAL_URL.test(href) && properties.target === undefined) {
					const rel = typeof properties.rel === "string" ? properties.rel.split(/\s+/).filter(Boolean) : [];
					if (!rel.includes("noreferrer")) {
						rel.push("noreferrer");
					}

					node.properties = { ...properties, target: "_blank", rel: rel.join(" ") };
				}
			}

			node.children?.forEach(visit);
		};

		visit(tree);
	};
}
