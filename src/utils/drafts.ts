type HasDraft = { data: { draft?: boolean } };

/**
 * Drafts are listed and built in dev so they can be previewed, and are kept out
 * of production builds, which also drops them from the sitemap and the feed.
 */
export function isDraftVisible(entry: HasDraft) {
	return import.meta.env.PROD ? entry.data.draft !== true : true;
}
