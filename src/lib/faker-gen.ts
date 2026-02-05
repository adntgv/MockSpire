import { faker } from '@faker-js/faker';
import { SchemaField, FieldType } from './types';

function generateValueForType(type: FieldType): any {
  switch (type) {
    case 'string':
      return faker.lorem.word();
    case 'number':
      return faker.number.int({ min: 1, max: 10000 });
    case 'boolean':
      return faker.datatype.boolean();
    case 'date':
      return faker.date.recent({ days: 365 }).toISOString();
    case 'email':
      return faker.internet.email();
    case 'name':
      return faker.person.fullName();
    case 'firstName':
      return faker.person.firstName();
    case 'lastName':
      return faker.person.lastName();
    case 'phone':
      return faker.phone.number();
    case 'address':
      return faker.location.streetAddress(true);
    case 'city':
      return faker.location.city();
    case 'country':
      return faker.location.country();
    case 'zipCode':
      return faker.location.zipCode();
    case 'url':
      return faker.internet.url();
    case 'avatar':
      return faker.image.avatar();
    case 'uuid':
      return faker.string.uuid();
    case 'paragraph':
      return faker.lorem.paragraph();
    case 'sentence':
      return faker.lorem.sentence();
    case 'word':
      return faker.lorem.word();
    case 'image':
      return faker.image.url();
    case 'company':
      return faker.company.name();
    case 'jobTitle':
      return faker.person.jobTitle();
    case 'color':
      return faker.color.rgb();
    case 'ip':
      return faker.internet.ip();
    case 'latitude':
      return parseFloat(faker.location.latitude().toString());
    case 'longitude':
      return parseFloat(faker.location.longitude().toString());
    default:
      return faker.lorem.word();
  }
}

export function generateFromSchema(schema: SchemaField[]): Record<string, any> {
  const result: Record<string, any> = {};

  for (const field of schema) {
    if (field.type === 'object' && field.children) {
      result[field.name] = generateFromSchema(field.children);
    } else if (field.type === 'array') {
      const count = field.arrayCount || 3;
      if (field.arrayItemChildren && field.arrayItemChildren.length > 0) {
        result[field.name] = Array.from({ length: count }, () =>
          generateFromSchema(field.arrayItemChildren!)
        );
      } else {
        const itemType = field.arrayItemType || 'string';
        result[field.name] = Array.from({ length: count }, () =>
          generateValueForType(itemType)
        );
      }
    } else {
      result[field.name] = generateValueForType(field.type);
    }
  }

  return result;
}

export function generateDataset(
  schema: SchemaField[],
  count: number
): Record<string, any>[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    ...generateFromSchema(schema),
  }));
}

// Infer schema from a sample JSON object
export function inferSchemaFromJSON(sample: any): SchemaField[] {
  if (typeof sample !== 'object' || sample === null) return [];

  const fields: SchemaField[] = [];

  for (const [key, value] of Object.entries(sample)) {
    if (key === 'id') continue; // skip id, we auto-generate it

    const field: SchemaField = { name: key, type: 'string' };

    if (Array.isArray(value)) {
      field.type = 'array';
      field.arrayCount = value.length || 3;
      if (value.length > 0) {
        const firstItem = value[0];
        if (typeof firstItem === 'object' && firstItem !== null) {
          field.arrayItemChildren = inferSchemaFromJSON(firstItem);
        } else {
          field.arrayItemType = inferPrimitiveType(firstItem, key);
        }
      }
    } else if (typeof value === 'object' && value !== null) {
      field.type = 'object';
      field.children = inferSchemaFromJSON(value);
    } else {
      field.type = inferPrimitiveType(value, key);
    }

    fields.push(field);
  }

  return fields;
}

function inferPrimitiveType(value: any, key: string): FieldType {
  const keyLower = key.toLowerCase();

  // Infer from key name patterns
  if (keyLower === 'email' || keyLower.includes('email')) return 'email';
  if (keyLower === 'name' || keyLower === 'fullname' || keyLower === 'full_name') return 'name';
  if (keyLower === 'firstname' || keyLower === 'first_name') return 'firstName';
  if (keyLower === 'lastname' || keyLower === 'last_name') return 'lastName';
  if (keyLower === 'phone' || keyLower.includes('phone') || keyLower.includes('tel')) return 'phone';
  if (keyLower === 'avatar' || keyLower === 'profile_image' || keyLower === 'profileimage') return 'avatar';
  if (keyLower === 'address' || keyLower === 'street') return 'address';
  if (keyLower === 'city') return 'city';
  if (keyLower === 'country') return 'country';
  if (keyLower === 'zip' || keyLower === 'zipcode' || keyLower === 'zip_code' || keyLower === 'postal') return 'zipCode';
  if (keyLower === 'url' || keyLower === 'website' || keyLower === 'link' || keyLower === 'href') return 'url';
  if (keyLower === 'image' || keyLower === 'photo' || keyLower === 'picture' || keyLower === 'thumbnail') return 'image';
  if (keyLower === 'company' || keyLower === 'organization' || keyLower === 'org') return 'company';
  if (keyLower === 'title' && typeof value === 'string') return 'jobTitle';
  if (keyLower === 'ip' || keyLower === 'ip_address') return 'ip';
  if (keyLower === 'lat' || keyLower === 'latitude') return 'latitude';
  if (keyLower === 'lng' || keyLower === 'lon' || keyLower === 'longitude') return 'longitude';
  if (keyLower === 'color' || keyLower === 'colour') return 'color';
  if (keyLower === 'description' || keyLower === 'bio' || keyLower === 'about') return 'paragraph';
  if (keyLower === 'sentence' || keyLower === 'summary' || keyLower === 'tagline') return 'sentence';

  // Infer from value type
  if (typeof value === 'number') return 'number';
  if (typeof value === 'boolean') return 'boolean';

  // Check if string looks like a date
  if (typeof value === 'string') {
    if (/^\d{4}-\d{2}-\d{2}/.test(value)) return 'date';
    if (/^https?:\/\//.test(value)) return 'url';
    if (/@/.test(value) && /\./.test(value)) return 'email';
  }

  return 'string';
}
