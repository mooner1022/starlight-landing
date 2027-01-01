/*
 * A small JavaScript highlighter for the landing page. The docs use shiki at build time; the editor here
 * is typed into in the browser, so it needs something that is tiny and runs on every keystroke.
 */

export type TokenKind = 'comment' | 'string' | 'number' | 'keyword' | 'function' | 'operator' | 'plain';
export interface Token {
	kind: TokenKind;
	text: string;
}

const KEYWORDS = new Set(
	(
		'async await break case catch class const continue default delete do else export extends false finally for ' +
		'from function if import in instanceof let new null of return static super switch this throw true try ' +
		'typeof undefined var void while yield'
	).split(' ')
);

// Groups: comment, string, number, word, operator. Anything else is matched one character at a time.
const PATTERN =
	/(\/\/.*|\/\*[\s\S]*?\*\/)|(`(?:\\[\s\S]|[^`\\])*`|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d+(?:\.\d+)?\b)|([\p{L}_$][\p{L}\p{N}_$]*)|([=!<>+\-*/&|?:%]+)|\s+|./gu;

/** Splits source code into lines of tokens. */
export function highlight(code: string): Token[][] {
	const lines: Token[][] = [[]];

	for (const match of code.matchAll(PATTERN)) {
		const [text, comment, string, number, word, operator] = match;
		let kind: TokenKind = 'plain';
		if (comment) kind = 'comment';
		else if (string) kind = 'string';
		else if (number) kind = 'number';
		else if (word && KEYWORDS.has(word)) kind = 'keyword';
		else if (word && code[match.index + text.length] === '(') kind = 'function';
		else if (operator) kind = 'operator';

		// Comments, template strings and whitespace can span lines.
		text.split('\n').forEach((part, i) => {
			if (i > 0) lines.push([]);
			if (part) lines[lines.length - 1].push({ kind, text: part });
		});
	}
	return lines;
}
