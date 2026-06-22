const test = require('node:test');
const assert = require('node:assert/strict');
const { resolveDataContext } = require('../src/services/data-context-resolver');

test('resuelve bindings usando dataContext sin modificar la metadata original', () => {
  const metadata = {
    dataContext: {
      user: {
        name: 'alvaro',
      },
    },
    components: [
      {
        props: [
          {
            name: 'value',
            binding: '$dataContext.user.name',
          },
        ],
      },
    ],
  };

  const resolvedMetadata = resolveDataContext(metadata);

  assert.equal(resolvedMetadata.components[0].props[0].value, 'alvaro');
  assert.equal(resolvedMetadata.components[0].props[0].binding, '$dataContext.user.name');
  assert.equal(metadata.components[0].props[0].value, undefined);
});

test('conserva el valor existente cuando el binding no existe', () => {
  const metadata = {
    dataContext: {},
    components: [
      {
        props: [
          {
            name: 'value',
            value: 'valor por defecto',
            binding: '$dataContext.user.name',
          },
        ],
      },
    ],
  };

  const resolvedMetadata = resolveDataContext(metadata);

  assert.equal(resolvedMetadata.components[0].props[0].value, 'valor por defecto');
});
