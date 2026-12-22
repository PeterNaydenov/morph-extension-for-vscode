// Grammar test spec: placeholders
// Checked by: npm run test:grammar (scripts/test-grammar.js)
const PH = 'meta.placeholder.morph';
const BEGIN = `${PH} punctuation.definition.placeholder.begin.morph`;
const END = `${PH} punctuation.definition.placeholder.end.morph`;
const SEP = `${PH} punctuation.separator.placeholder.morph`;
const DATA = `${PH} variable.placeholder.data.morph variable.other.data.morph`;
const ACTION = `${PH} variable.placeholder.action.morph variable.other.action.morph`;
const NAME = `${PH} variable.placeholder.name.morph variable.other.name.morph`;

module.exports = {
  description: 'Placeholder highlighting',
  lines: [
    '<div>',
    [
      '  <p>{{data::}}</p>',
      [
        ['{{', BEGIN],
        ['data', DATA],
        ['::', SEP],
        ['}}', END],
        ['</p>', `meta.tag.structure.p.end.html - ${PH}`],
      ],
    ],
    [
      '  <span>{{::action}}</span>',
      [
        ['::', SEP],
        ['action', `${NAME} - variable.other.data.morph`],
        ['}}', END],
        ['</span>', `meta.tag.inline.span.end.html - ${PH}`],
      ],
    ],
    [
      '  <h1>{{data:action}}</h1>',
      [
        ['data', DATA],
        [':', SEP],
        ['action', ACTION],
        ['}}', END],
      ],
    ],
    [
      '  <div>{{user:name:email}}</div>',
      [
        ['user', DATA],
        [':', SEP, 0],
        ['name', ACTION],
        [':', SEP, 1],
        ['email', NAME],
        ['}}', END],
        ['</div>', `meta.tag.structure.div.end.html - ${PH}`],
      ],
    ],
    [
      '  <a>{{ list : [] fmt, #wrap : title }}</a> <b>x</b>',
      [
        [' list ', DATA],
        [' [] fmt, #wrap ', ACTION],
        [' title ', NAME],
        ['}}', END],
        ['</a>', `meta.tag.inline.a.end.html - ${PH}`],
        ['<b>', 'meta.tag.inline.b.start.html'],
      ],
    ],
    [
      '  <section>{{::}}</section>',
      [
        ['{{', BEGIN],
        ['::', SEP],
        ['}}', END],
        ['</section>', `meta.tag.structure.section.end.html - ${PH}`],
      ],
    ],
    [
      '  <p>{{first}} and {{second::}}</p>',
      [
        ['{{first}}', PH],
        ['first', DATA],
        [' and ', `- ${PH}`],
        ['{{second::}}', PH],
        ['second', DATA],
      ],
    ],
    '</div>',
  ],
};
