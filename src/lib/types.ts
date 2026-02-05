export type FieldType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'date'
  | 'email'
  | 'name'
  | 'firstName'
  | 'lastName'
  | 'phone'
  | 'address'
  | 'city'
  | 'country'
  | 'zipCode'
  | 'url'
  | 'avatar'
  | 'uuid'
  | 'paragraph'
  | 'sentence'
  | 'word'
  | 'image'
  | 'company'
  | 'jobTitle'
  | 'color'
  | 'ip'
  | 'latitude'
  | 'longitude'
  | 'object'
  | 'array';

export interface SchemaField {
  name: string;
  type: FieldType;
  children?: SchemaField[]; // for nested objects
  arrayItemType?: FieldType; // for arrays of primitives
  arrayItemChildren?: SchemaField[]; // for arrays of objects
  arrayCount?: number; // how many items in array
}

export interface EndpointConfig {
  delay: number; // ms delay before response
  pagination: boolean;
  pageSize: number;
  errorRate: number; // 0-100, percentage chance of returning error
}

export interface MockEndpoint {
  id: string;
  user_id: string | null;
  anonymous_token: string | null;
  slug: string;
  title: string | null;
  schema: SchemaField[];
  config: EndpointConfig;
  is_active: boolean;
  request_count: number;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      mock_endpoints: {
        Row: MockEndpoint;
        Insert: Omit<MockEndpoint, 'id' | 'created_at' | 'updated_at' | 'request_count'>;
        Update: Partial<Omit<MockEndpoint, 'id' | 'created_at'>>;
      };
    };
  };
}

export const FIELD_TYPES: { value: FieldType; label: string; category: string }[] = [
  { value: 'string', label: 'String', category: 'Basic' },
  { value: 'number', label: 'Number', category: 'Basic' },
  { value: 'boolean', label: 'Boolean', category: 'Basic' },
  { value: 'uuid', label: 'UUID', category: 'Basic' },
  { value: 'name', label: 'Full Name', category: 'Person' },
  { value: 'firstName', label: 'First Name', category: 'Person' },
  { value: 'lastName', label: 'Last Name', category: 'Person' },
  { value: 'email', label: 'Email', category: 'Person' },
  { value: 'phone', label: 'Phone', category: 'Person' },
  { value: 'avatar', label: 'Avatar URL', category: 'Person' },
  { value: 'jobTitle', label: 'Job Title', category: 'Person' },
  { value: 'address', label: 'Address', category: 'Location' },
  { value: 'city', label: 'City', category: 'Location' },
  { value: 'country', label: 'Country', category: 'Location' },
  { value: 'zipCode', label: 'Zip Code', category: 'Location' },
  { value: 'latitude', label: 'Latitude', category: 'Location' },
  { value: 'longitude', label: 'Longitude', category: 'Location' },
  { value: 'date', label: 'Date', category: 'Other' },
  { value: 'url', label: 'URL', category: 'Other' },
  { value: 'image', label: 'Image URL', category: 'Other' },
  { value: 'company', label: 'Company', category: 'Other' },
  { value: 'color', label: 'Color', category: 'Other' },
  { value: 'ip', label: 'IP Address', category: 'Other' },
  { value: 'paragraph', label: 'Paragraph', category: 'Text' },
  { value: 'sentence', label: 'Sentence', category: 'Text' },
  { value: 'word', label: 'Word', category: 'Text' },
  { value: 'object', label: 'Object', category: 'Complex' },
  { value: 'array', label: 'Array', category: 'Complex' },
];
