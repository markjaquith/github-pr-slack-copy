const TRAILING_TITLE_CHARACTERS = [" ", "-"]

export function normalizePrTitle(rawTitle: string): string {
	let title = rawTitle
		.replace(/\n/g, " ")
		.replace(/\s*#\d+(?:\s*Edit title)?\s*$/, "")
		.replace(/\s+/g, " ")
		.trim()

	while (TRAILING_TITLE_CHARACTERS.includes(title.at(-1) ?? "")) {
		title = title.slice(0, -1)
	}

	return title
}
