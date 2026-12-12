export type BlogLang = "en" | "es";

const shared = ["personal", "tech"];

export const allowedTags: Record<BlogLang, readonly string[]> = {
	en: [...shared, "books", "thoughts", "misc", "music", "things i liked"],
	es: [
		...shared,
		"libros",
		"pensamientos",
		"varios",
		"música",
		"cosas interesantes",
		"viajes",
	],
};
