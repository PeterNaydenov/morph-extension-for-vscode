// Grammar test spec: helpers
// Checked by: npm run test:grammar (scripts/test-grammar.js)
const JS = 'source.js.embedded.morph';

module.exports = {
  description: 'Helper function highlighting',
  lines: [
    ['<script>', [['<script>', JS]]],
    [
      'function formatDate(date) {',
      [
        ['function', `${JS} storage.type.function.js`],
        ['formatDate', `${JS} entity.name.function.js`],
        ['date', `${JS} variable.parameter.js`],
      ],
    ],
    [
      '  return new Date(date).toLocaleDateString();',
      [['return', `${JS} keyword.control.flow.js`]],
    ],
    '}',
    '',
    [
      'const config = {',
      [
        ['const', `${JS} storage.type.js`],
        ['config', `${JS} variable.other.constant.js`],
      ],
    ],
    ["  theme: 'dark'", [['theme', `${JS} meta.object-literal.key.js`]]],
    '};',
    '',
    [
      'let userSession = null;',
      [
        ['let', `${JS} storage.type.js`],
        ['null', `${JS} constant.language.null.js`],
      ],
    ],
    '',
    [
      'class UserService {',
      [
        ['class', `${JS} storage.type.class.js`],
        ['UserService', `${JS} entity.name.type.class.js`],
      ],
    ],
    '  constructor() {',
    ['    this.users = [];', [['this', `${JS} variable.language.this.js`]]],
    '  }',
    '}',
    '',
    [
      'const arrow = (param) => param;',
      [['=>', `${JS} storage.type.function.arrow.js`]],
    ],
    ['</script>', [['</script>', JS]]],
    [
      '<div>{{::after}}</div>',
      [
        ['<', `meta.tag.structure.div.start.html - ${JS}`],
        [
          '::',
          'meta.placeholder.morph punctuation.separator.placeholder.morph',
        ],
      ],
    ],
  ],
};
