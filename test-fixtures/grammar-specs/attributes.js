// Grammar test spec: placeholders inside HTML tags and attributes
// Checked by: npm run test:grammar (scripts/test-grammar.js)
const PH = 'meta.placeholder.morph';
const BEGIN = `${PH} punctuation.definition.placeholder.begin.morph`;
const END = `${PH} punctuation.definition.placeholder.end.morph`;
const SEP = `${PH} punctuation.separator.placeholder.morph`;
const DATA = `${PH} variable.other.data.morph`;
const ACTION = `${PH} variable.other.action.morph`;
const NAME = `${PH} variable.other.name.morph`;
const STR = 'string.quoted.double.html';

module.exports = {
  description: 'Placeholders inside attributes',
  lines: [
    [
      '<a href="{{url}}" class="btn {{::cls}} big">text</a>',
      [
        ['{{', `${STR} ${BEGIN}`],
        ['url', `${STR} ${DATA}`],
        ['}}', `${STR} ${END}`],
        ['class', `entity.other.attribute-name.html - ${PH} ${STR}`],
        ['btn ', `${STR} - ${PH}`],
        ['::', SEP],
        ['cls', NAME],
        [' big', `${STR} - ${PH}`],
        ['text', `source.morph - ${PH} ${STR}`],
      ],
    ],
    [
      "<a href='{{user:link:profile}}'>text</a>",
      [
        ['user', `string.quoted.single.html ${DATA}`],
        ['link', ACTION],
        ['profile', NAME],
        ['</a>', `meta.tag.inline.a.end.html - ${PH}`],
      ],
    ],
    // Unquoted value, and a placeholder in place of an attribute
    [
      '<a href={{url}} {{attrs}} id="x">text</a>',
      [
        ['url', DATA],
        ['attrs', DATA],
        ['id', `entity.other.attribute-name.html - ${PH}`],
      ],
    ],
    // Attributes with embedded CSS and JavaScript
    [
      '<b style="color: {{c}}; top: 0" onclick="go({{id}}, 1)" id="x">text</b>',
      [
        ['{{c}}', PH],
        ['; top: 0', `source.css - ${PH}`],
        ['{{id}}', PH],
        ['1', `constant.numeric.decimal.js - ${PH}`],
        ['id', `entity.other.attribute-name.html - ${PH}`, 1],
      ],
    ],
    // Tag spanning several lines
    '<img',
    ['  src="{{src}}"', [['src', DATA, 1]]],
    ['/>', [['/>', 'punctuation.definition.tag.end.html']]],
    // An unclosed placeholder must not swallow the rest of the tag
    [
      '<i title="{{oops" id="x">text</i>',
      [
        ['{{oops', `${STR} - ${PH}`],
        ['id', `entity.other.attribute-name.html - ${PH}`],
      ],
    ],
    // Left alone: comments, scripts and styles
    ['<!-- {{note}} -->', [['{{note}}', `comment.block.html - ${PH}`]]],
    '<script>',
    ['const a = "{{x}}";', [['{{x}}', `string.quoted.double.js - ${PH}`]]],
    '</script>',
    '<style>',
    ['.a { color: {{x}}; }', [['{{x}}', `source.css.embedded.morph - ${PH}`]]],
    '</style>',
  ],
};
