const DATA_CONTEXT_PREFIX = '$dataContext';
const unsafePathSegments = new Set(['__proto__', 'constructor', 'prototype']);

function getValueByPath(source, path) {
  if (path === DATA_CONTEXT_PREFIX) {
    return { found: true, value: source };
  }

  if (!path.startsWith(`${DATA_CONTEXT_PREFIX}.`)) {
    return { found: false };
  }

  const segments = path.slice(DATA_CONTEXT_PREFIX.length + 1).split('.');
  let currentValue = source;

  for (const segment of segments) {
    if (
      !segment
      || unsafePathSegments.has(segment)
      || currentValue === null
      || typeof currentValue !== 'object'
      || !Object.hasOwn(currentValue, segment)
    ) {
      return { found: false };
    }

    currentValue = currentValue[segment];
  }

  return { found: true, value: currentValue };
}

function resolveDataContext(metadata) {
  const resolvedMetadata = structuredClone(metadata);
  const dataContext = resolvedMetadata.dataContext;

  if (!dataContext || typeof dataContext !== 'object') {
    return resolvedMetadata;
  }

  for (const component of resolvedMetadata.components ?? []) {
    for (const prop of component.props ?? []) {
      if (typeof prop.binding !== 'string') {
        continue;
      }

      const result = getValueByPath(dataContext, prop.binding);

      if (result.found) {
        prop.value = result.value;
      }
    }
  }

  return resolvedMetadata;
}

module.exports = { resolveDataContext };
