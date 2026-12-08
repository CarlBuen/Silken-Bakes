const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function requiredText(value, fieldName, maxLength) {
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} is required.`);
  }

  const text = value.trim();
  if (!text || text.length > maxLength) {
    throw new Error(`${fieldName} must be between 1 and ${maxLength} characters.`);
  }

  return text;
}

function optionalText(value, fieldName, maxLength) {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  if (typeof value !== 'string') {
    throw new Error(`${fieldName} must be text.`);
  }

  const text = value.trim();
  if (text.length > maxLength) {
    throw new Error(`${fieldName} cannot exceed ${maxLength} characters.`);
  }

  return text;
}

function validateId(id, fieldName) {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error(`${fieldName} is invalid.`);
  }
  return id;
}

function validateArchiveStatus(archived) {
  if (typeof archived !== 'boolean') {
    throw new Error('Status change is invalid.');
  }
  return archived;
}

function validateImage(imageDataUrl) {
  if (imageDataUrl === undefined || imageDataUrl === null || imageDataUrl === '') {
    return null;
  }
  if (typeof imageDataUrl !== 'string' || imageDataUrl.length > Math.ceil(MAX_IMAGE_BYTES * 4 / 3) + 128) {
    throw new Error('Product image must be 2 MB or smaller.');
  }

  const match = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(imageDataUrl);
  if (!match || !IMAGE_TYPES.has(match[1])) {
    throw new Error('Choose a PNG, JPEG, or WebP product image.');
  }

  const [, mimeType, encoded] = match;
  const data = Buffer.from(encoded, 'base64');
  if (
    data.length === 0 ||
    data.length > MAX_IMAGE_BYTES ||
    data.toString('base64') !== encoded
  ) {
    throw new Error('Product image must be a valid image no larger than 2 MB.');
  }

  const validSignature = (
    (mimeType === 'image/png' &&
      data.length >= 8 &&
      data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) &&
      data.toString('ascii', 12, 16) === 'IHDR') ||
    (mimeType === 'image/jpeg' &&
      data.length >= 3 &&
      data[0] === 0xff &&
      data[1] === 0xd8 &&
      data[2] === 0xff) ||
    (mimeType === 'image/webp' &&
      data.length >= 12 &&
      data.toString('ascii', 0, 4) === 'RIFF' &&
      data.toString('ascii', 8, 12) === 'WEBP')
  );
  if (!validSignature) {
    throw new Error('The selected file does not match a supported image format.');
  }

  return { data, mimeType };
}

function validateProductInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Product details are required.');
  }

  const removeImage = input.removeImage === undefined ? false : input.removeImage;
  if (typeof removeImage !== 'boolean') {
    throw new Error('Product image selection is invalid.');
  }
  const image = validateImage(input.imageDataUrl);
  if (removeImage && image) {
    throw new Error('Choose a new image or remove the current image, not both.');
  }

  return {
    name: requiredText(input.name, 'Product name', 120),
    category: requiredText(input.category, 'Product category', 60),
    description: optionalText(input.description, 'Description', 2000),
    notes: optionalText(input.notes, 'Internal notes', 2000),
    image,
    removeImage
  };
}

function validateCategoryInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Product category details are required.');
  }
  return {
    name: requiredText(input.name, 'Product category name', 60),
    description: optionalText(input.description, 'Category description', 500)
  };
}

function validateVersionInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    throw new Error('Version details are required.');
  }

  let servings = null;
  if (input.servings !== undefined && input.servings !== null && input.servings !== '') {
    const rawServings = input.servings;
    if (
      !(typeof rawServings === 'number' && Number.isSafeInteger(rawServings) && rawServings > 0) &&
      !(typeof rawServings === 'string' && /^[1-9]\d*$/.test(rawServings) &&
        Number.isSafeInteger(Number(rawServings)))
    ) {
      throw new Error('Servings must be a positive whole number.');
    }
    servings = Number(rawServings);
  }

  return {
    name: requiredText(input.name, 'Version name', 120),
    sizeDescription: optionalText(input.sizeDescription, 'Size or variation description', 160),
    diameter: optionalText(input.diameter, 'Diameter or physical size', 80),
    servings,
    packagingDescription: optionalText(input.packagingDescription, 'Packaging description', 500),
    notes: optionalText(input.notes, 'Version notes', 2000)
  };
}

function validateListFilters(filters = {}) {
  if (!filters || typeof filters !== 'object' || Array.isArray(filters)) {
    throw new Error('Product filters are invalid.');
  }

  const search = filters.search === undefined ? '' : filters.search;
  const category = filters.category === undefined ? '' : filters.category;
  const status = filters.status === undefined ? 'active' : filters.status;
  const sortBy = filters.sortBy === undefined ? 'name' : filters.sortBy;
  const sortDirection = filters.sortDirection === undefined ? 'asc' : filters.sortDirection;

  if (typeof search !== 'string' || search.length > 100) {
    throw new Error('Search text cannot exceed 100 characters.');
  }
  if (typeof category !== 'string' || category.length > 60) {
    throw new Error('Product category filter is invalid.');
  }
  if (!['active', 'archived', 'all'].includes(status)) {
    throw new Error('Product status filter is invalid.');
  }
  if (!['name', 'category', 'versionCount', 'createdAt', 'updatedAt', 'status'].includes(sortBy)) {
    throw new Error('Product sort field is invalid.');
  }
  if (!['asc', 'desc'].includes(sortDirection)) {
    throw new Error('Product sort direction is invalid.');
  }

  return { search: search.trim(), category: category.trim(), status, sortBy, sortDirection };
}

module.exports = {
  validateArchiveStatus,
  validateCategoryInput,
  validateId,
  validateListFilters,
  validateProductInput,
  validateVersionInput
};
const { Buffer } = require('buffer');

