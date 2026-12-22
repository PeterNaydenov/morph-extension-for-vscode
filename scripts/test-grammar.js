#!/usr/bin/env node
/**
 * Grammar tests for src/syntaxes/morph.tmLanguage.json.
 *
 * Tokenizes the specs in test-fixtures/grammar-specs/*.js with the same
 * engine VS Code uses (vscode-textmate + vscode-oniguruma), loading the
 * embedded HTML/JS/CSS/JSON grammars from test-fixtures/grammars/.
 *
 * A spec exports { description, lines }. Each line is a plain source string
 * or [source, [[text, scopes, occurrence?], ...]]: the n-th occurrence of
 * `text` (default 0) in `source` must carry every scope before " - " and
 * none of the scopes after it, e.g. "meta.tag.html - meta.placeholder.morph".
 *
 * Usage: node scripts/test-grammar.js
 */
const fs = require('node:fs');
const path = require('node:path');
const vsctm = require('vscode-textmate');
const oniguruma = require('vscode-oniguruma');

const root = path.resolve(__dirname, '..');
const specDir = path.join(root, 'test-fixtures', 'grammar-specs');
const vendored = path.join(root, 'test-fixtures', 'grammars');
const grammarFiles = {
  'source.morph': path.join(root, 'src', 'syntaxes', 'morph.tmLanguage.json'),
  'text.html.basic': path.join(vendored, 'html.tmLanguage.json'),
  'source.js': path.join(vendored, 'JavaScript.tmLanguage.json'),
  'source.css': path.join(vendored, 'css.tmLanguage.json'),
  'source.json': path.join(vendored, 'JSON.tmLanguage.json'),
};

const missingGrammars = new Set();

function createRegistry() {
  const wasm = fs.readFileSync(
    path.join(path.dirname(require.resolve('vscode-oniguruma')), 'onig.wasm')
  );
  const onigLib = oniguruma.loadWASM(wasm.buffer).then(() => ({
    createOnigScanner: (patterns) => new oniguruma.OnigScanner(patterns),
    createOnigString: (s) => new oniguruma.OnigString(s),
  }));
  return new vsctm.Registry({
    onigLib,
    loadGrammar: async (scopeName) => {
      const file = grammarFiles[scopeName];
      if (!file) {
        missingGrammars.add(scopeName);
        return null;
      }
      return vsctm.parseRawGrammar(fs.readFileSync(file, 'utf8'), file);
    },
  });
}

function parseScopes(spec) {
  const [required, excluded = '', ...rest] = ` ${spec} `.split(' - ');
  if (rest.length) throw new Error(`Only one " - " allowed in "${spec}"`);
  const words = (s) => s.split(/\s+/).filter(Boolean);
  return { required: words(required), excluded: words(excluded) };
}

function locate(source, text, occurrence = 0) {
  let col = -1;
  for (let i = 0; i <= occurrence; i++) {
    col = source.indexOf(text, col + 1);
    if (col === -1) {
      throw new Error(`"${text}" (#${occurrence}) not found in: ${source}`);
    }
  }
  return col;
}

function runSpec(grammar, file, spec) {
  const failures = [];
  let ruleStack = vsctm.INITIAL;
  let checks = 0;
  spec.lines.forEach((entry, index) => {
    const [source, assertions = []] = Array.isArray(entry) ? entry : [entry];
    const { tokens, ruleStack: next } = grammar.tokenizeLine(source, ruleStack);
    ruleStack = next;
    for (const [text, scopes, occurrence] of assertions) {
      checks++;
      const from = locate(source, text, occurrence);
      const to = from + text.length;
      const { required, excluded } = parseScopes(scopes);
      for (const token of tokens) {
        if (token.endIndex <= from || token.startIndex >= to) continue;
        const missing = required.filter((s) => !token.scopes.includes(s));
        const unexpected = excluded.filter((s) => token.scopes.includes(s));
        if (missing.length || unexpected.length) {
          const marker = `${' '.repeat(token.startIndex)}${'^'.repeat(
            Math.max(1, Math.min(token.endIndex, to) - token.startIndex)
          )}`;
          failures.push(
            [
              `  ${file}:${index + 1} "${text}"`,
              `    ${source}`,
              `    ${marker}`,
              missing.length && `    missing:    ${missing.join(' ')}`,
              unexpected.length && `    unexpected: ${unexpected.join(' ')}`,
              `    actual:     ${token.scopes.join(' ')}`,
            ]
              .filter(Boolean)
              .join('\n')
          );
        }
      }
    }
  });
  return { failures, checks };
}

async function main() {
  const grammar = await createRegistry().loadGrammar('source.morph');
  const files = fs.readdirSync(specDir).filter((f) => f.endsWith('.js'));
  let failed = 0;
  for (const file of files) {
    const spec = require(path.join(specDir, file));
    const { failures, checks } = runSpec(grammar, file, spec);
    if (failures.length) {
      failed++;
      console.error(
        `✖ ${spec.description} (${file})\n${failures.join('\n\n')}\n`
      );
    } else {
      console.log(`✓ ${spec.description} (${file}, ${checks} checks)`);
    }
  }
  if (missingGrammars.size) {
    console.error(`✖ Grammars not found: ${[...missingGrammars].join(', ')}`);
    failed++;
  }
  if (failed) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
