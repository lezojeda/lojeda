import { getCollection, type CollectionEntry } from "astro:content";
import { isDraftVisible } from "./drafts";
import { allowedTags, type BlogLang } from "./tags";

/**
 * Returns the posts of one language, after checking their tags against the
 * allowed list. The check runs during the build, so a typo or a tag borrowed
 * from the other language fails instead of adding a stray category.
 */
export async function getBlogPosts(lang: BlogLang): Promise<CollectionEntry<"blog">[]> {
	const posts = await getCollection("blog");
	const owned = posts.filter(post => post.id.startsWith(`${lang}/`));

	for (const post of owned) {
		for (const tag of post.data.tags ?? []) {
			if (!allowedTags[lang].includes(tag)) {
				throw new Error(
					`Unknown tag "${tag}" in src/content/blog/${post.id}. Allowed ${lang} tags: ${allowedTags[lang].join(", ")}`
				);
			}
		}
	}

	return owned.filter(isDraftVisible);
}
