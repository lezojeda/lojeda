import type { CollectionEntry } from "astro:content";
import { getBlogPosts } from "./blogPosts";
import type { BlogLang } from "./tags";

/**
 * Builds the static paths for one language only.
 *
 * The route param comes from the entry slug, with the language folder removed
 * when present, so the generated URL is `/blog/<slug>` or `/es/blog/<slug>`.
 */
export async function getBlogPaths(lang: BlogLang) {
	const posts = await getBlogPosts(lang);
	const prefix = `${lang}/`;

	return posts.flatMap(
		(post): { params: { slug: string }; props: CollectionEntry<"blog"> }[] => {
			const id = post.id.replace(/\.(md|mdx)$/, "");
			const slug = post.slug ?? id;
			const rest = slug.startsWith(prefix) ? slug.slice(prefix.length) : slug;

			return [{ params: { slug: rest }, props: post }];
		}
	);
}
