function validateMetadata(metadata) {
  const errors = [];

  if (!metadata || typeof metadata !== 'object' || Array.isArray(metadata)) {
    return ['El body debe ser un objeto JSON'];
  }

  if (typeof metadata.schemaVersion !== 'string' || !metadata.schemaVersion.trim()) {
    errors.push('schemaVersion debe ser un string no vacío');
  }

  if (
    typeof metadata.generatedAt !== 'string'
    || Number.isNaN(Date.parse(metadata.generatedAt))
  ) {
    errors.push('generatedAt debe ser una fecha ISO válida');
  }

  if (!metadata.layout || typeof metadata.layout !== 'object') {
    errors.push('layout es requerido');
  } else {
    if (metadata.layout.type !== 'grid') {
      errors.push('layout.type debe ser "grid"');
    }
    if (!Number.isInteger(metadata.layout.columns) || metadata.layout.columns <= 0) {
      errors.push('layout.columns debe ser un entero positivo');
    }
    if (!Number.isInteger(metadata.layout.rows) || metadata.layout.rows <= 0) {
      errors.push('layout.rows debe ser un entero positivo');
    }
  }

  if (!metadata.dataContext || typeof metadata.dataContext !== 'object') {
    errors.push('dataContext debe ser un objeto');
  }

  if (!Array.isArray(metadata.components)) {
    errors.push('components debe ser un arreglo');
  } else {
    metadata.components.forEach((component, index) => {
      if (!component || typeof component !== 'object') {
        errors.push(`components[${index}] debe ser un objeto`);
        return;
      }
      if (typeof component.id !== 'string' || !component.id.trim()) {
        errors.push(`components[${index}].id debe ser un string no vacío`);
      }
      if (typeof component.tag !== 'string' || !component.tag.trim()) {
        errors.push(`components[${index}].tag debe ser un string no vacío`);
      }
      if (!component.layout || typeof component.layout !== 'object') {
        errors.push(`components[${index}].layout es requerido`);
      }
      if (!Array.isArray(component.props)) {
        errors.push(`components[${index}].props debe ser un arreglo`);
      }
    });
  }

  return errors;
}

module.exports = { validateMetadata };
