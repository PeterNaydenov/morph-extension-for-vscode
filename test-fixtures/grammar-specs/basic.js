// Grammar test spec: basic
// Checked by: npm run test:grammar (scripts/test-grammar.js)
const PH = 'meta.placeholder.morph';

module.exports = {
  description: 'Basic section detection',
  lines: [
    [
      '<div class="container">',
      [
        [
          '<',
          'meta.tag.structure.div.start.html punctuation.definition.tag.begin.html',
        ],
        ['class', 'meta.attribute.class.html entity.other.attribute-name.html'],
      ],
    ],
    [
      '  <h1>{{::title}}</h1>',
      [
        ['{{', `${PH} punctuation.definition.placeholder.begin.morph`],
        ['::', `${PH} punctuation.separator.placeholder.morph`],
        ['title', `${PH} variable.other.name.morph`],
        ['}}', `${PH} punctuation.definition.placeholder.end.morph`],
        [
          '</',
          `meta.tag.structure.h1.end.html punctuation.definition.tag.begin.html - ${PH}`,
        ],
        ['h1', 'meta.tag.structure.h1.end.html entity.name.tag.html', 1],
      ],
    ],
    ['</div>', [['</', 'meta.tag.structure.div.end.html']]],
    '',
    ['<script>', [['<script>', 'source.js.embedded.morph']]],
    [
      'function test() {}',
      [
        ['function', 'source.js.embedded.morph storage.type.function.js'],
        ['test', 'source.js.embedded.morph entity.name.function.js'],
      ],
    ],
    ['</script>', [['</script>', 'source.js.embedded.morph']]],
    '',
    [
      '<script type="application/json">',
      [
        [
          '<script type="application/json">',
          'source.json.embedded.morph - source.js.embedded.morph',
        ],
      ],
    ],
    [
      '{"key": "value"}',
      [
        [
          '{',
          'source.json.embedded.morph punctuation.definition.dictionary.begin.json',
        ],
        ['key', 'source.json.embedded.morph support.type.property-name.json'],
        ['value', 'source.json.embedded.morph string.quoted.double.json'],
      ],
    ],
    ['</script>', [['</script>', 'source.json.embedded.morph']]],
    '',
    ['<style>', [['<style>', 'source.css.embedded.morph']]],
    [
      '.test { color: red; }',
      [
        [
          'test',
          'source.css.embedded.morph entity.other.attribute-name.class.css',
        ],
        ['color', 'source.css.embedded.morph support.type.property-name.css'],
      ],
    ],
    ['</style>', [['</style>', 'source.css.embedded.morph']]],
    '',
    [
      '<p>after sections</p>',
      [
        [
          '<',
          'meta.tag.structure.p.start.html - source.css.embedded.morph source.js.embedded.morph',
        ],
      ],
    ],
  ],
};
