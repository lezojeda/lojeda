import { getCollection, type CollectionEntry } from "astro:content";
import { isDraftVisible } from "./drafts";

type BlogLang = "en" | "es";

/**
 * Builds the static paths for one language only.
 *
 * The language comes from the entry id, which always carries the `en/` or `es/`
 * folder. The route param comes from the entry slug, with that folder removed
 * when present, so the generated URL is `/blog/<slug>` or `/es/blog/<slug>`.
 */
export async function getBlogPaths(lang: BlogLang) {
	const posts = await getCollection("blog");
	const prefix = `${lang}/`;

	return posts.flatMap(
		(post): { params: { slug: string }; props: CollectionEntry<"blog"> }[] => {
			const id = post.id.replace(/\.(md|mdx)$/, "");

			if (id.split("/")[0] !== lang) return [];
			if (!isDraftVisible(post)) return [];

			const slug = post.slug ?? id;
			const rest = slug.startsWith(prefix) ? slug.slice(prefix.length) : slug;

			return [{ params: { slug: rest }, props: post }];
		}
	);
}
