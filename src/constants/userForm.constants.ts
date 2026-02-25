import type { SelectOption } from '../components/FormField';

export const USER_FORM_LABELS = {
    PAGE_TITLE: 'Create User',
    PAGE_SUBTITLE: 'Fill in the details below to register a new user.',
    BACK_BTN: 'Back to Users',
    SUBMIT_BTN: 'Create User',
    SUBMITTING_BTN: 'Creating…',
    CANCEL_BTN: 'Cancel',
    SECTION_PERSONAL: 'Personal Information',
    SECTION_COMPANY: 'Company Details',
    SECTION_ADDRESS: 'Address',
} as const;

export const USER_FORM_PLACEHOLDERS = {
    FIRST_NAME: 'Emily',
    LAST_NAME: 'Johnson',
    EMAIL: 'emily@example.com',
    PHONE: '+1 800 123 4567',
    USERNAME: 'emilys',
    AGE: '29',
    SELECT_GENDER: '— Select gender —',
    COMPANY_NAME: 'Acme Corp',
    SELECT_DEPARTMENT: '— Select —',
    JOB_TITLE: 'Sales Manager',
    CITY: 'Phoenix',
    STATE: 'Mississippi',
    COUNTRY: 'United States',
    ADDRESS_LINE: '626 Main Street',
} as const;

export const DEPARTMENT_OPTIONS: SelectOption[] = [
    'Engineering', 'Marketing', 'Sales', 'HR', 'Finance',
    'Operations', 'Design', 'Legal', 'Product',
].map((d) => ({ value: d, label: d }));

export const GENDER_OPTIONS: SelectOption[] = ['male', 'female', 'other'].map((g) => ({
    value: g,
    label: g.charAt(0).toUpperCase() + g.slice(1),
}));

export const ROLE_OPTIONS: SelectOption[] = ['admin', 'moderator', 'user'].map((r) => ({
    value: r,
    label: r.charAt(0).toUpperCase() + r.slice(1),
}));

export const USER_FORM_ERRORS = {
    FIRST_NAME_REQUIRED: 'First name is required.',
    LAST_NAME_REQUIRED: 'Last name is required.',
    EMAIL_REQUIRED: 'Email is required.',
    EMAIL_INVALID: 'Invalid email address.',
    PHONE_REQUIRED: 'Phone is required.',
    USERNAME_REQUIRED: 'Username is required.',
    AGE_REQUIRED: 'Age is required.',
    AGE_INVALID: 'Enter a valid age (16–100).',
    GENDER_REQUIRED: 'Select a gender.',
    COMPANY_REQUIRED: 'Company is required.',
    DEPARTMENT_REQUIRED: 'Department is required.',
    ADDRESS_REQUIRED: 'Address is required.',
    CITY_REQUIRED: 'City is required.',
    STATE_REQUIRED: 'State is required.',
    COUNTRY_REQUIRED: 'Country is required.',
    SUBMIT_FAILED: 'Failed to create user. Please try again.',
} as const;

export const USER_FORM_CONSTRAINTS = {
    AGE_MIN: 16,
    AGE_MAX: 100,
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
} as const;

export const USER_FORM_INITIAL = {
    firstName: '', lastName: '', email: '', phone: '', username: '',
    age: '', gender: '', role: 'user',
    companyName: '', department: '', jobTitle: '',
    addressLine: '', city: '', state: '', country: '',
} as const;
