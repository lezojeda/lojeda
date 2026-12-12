const siteUrl = import.meta.env.SITE;

export const SITE_TITLE = new URL(siteUrl).hostname
	.replace(/^www\./, "")
	.split(".")[0];
export const MOBILE_SITE_TITLE = SITE_TITLE;
export const SITE_DESCRIPTION =
	"The personal webpage of Lucas Ezequiel Ojeda";
