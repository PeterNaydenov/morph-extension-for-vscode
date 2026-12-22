# Vendored TextMate grammars (test-only)

The Morph grammar embeds `text.html.basic`, `source.js`, `source.css` and
`source.json`. These copies let `npm run test:grammar` (scripts/test-grammar.js) tokenize fixtures
exactly like VS Code does, without downloading VS Code first.

Copied unchanged from VS Code 1.151.1
(`resources/app/extensions/{html,javascript,css,json}/syntaxes/`), which is
MIT licensed — see https://github.com/microsoft/vscode/blob/main/LICENSE.txt
and the upstream sources named in each file's `information_for_contributors`.

They are excluded from the published extension (`.vscodeignore`) and from
Biome. To refresh them, copy the same files from a newer VS Code build.
