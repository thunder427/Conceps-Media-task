import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Alert, CircularProgress } from '@mui/material';
import { ArrowBack as BackIcon, PersonAdd as PersonAddIcon } from '@mui/icons-material';
import FormField from '../../components/FormField';
import '../../styles/users/user-form.css';
import {
    USER_FORM_LABELS,
    USER_FORM_PLACEHOLDERS,
    USER_FORM_ERRORS,
    USER_FORM_CONSTRAINTS,
    USER_FORM_INITIAL,
    DEPARTMENT_OPTIONS,
    GENDER_OPTIONS,
    ROLE_OPTIONS,
} from '../../constants/userForm.constants';

// ── Field meta ─────────────────────────────────────────────────────
interface FormState {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    username: string;
    age: string;
    gender: string;
    role: string;
    companyName: string;
    department: string;
    jobTitle: string;
    addressLine: string;
    city: string;
    state: string;
    country: string;
}

interface FormErrors {
    [key: string]: string;
}

// ── Validation ─────────────────────────────────────────────────────
function validate(form: FormState): FormErrors {
    const errors: FormErrors = {};
    if (!form.firstName.trim()) errors.firstName = USER_FORM_ERRORS.FIRST_NAME_REQUIRED;
    if (!form.lastName.trim()) errors.lastName = USER_FORM_ERRORS.LAST_NAME_REQUIRED;
    if (!form.email.trim()) errors.email = USER_FORM_ERRORS.EMAIL_REQUIRED;
    else if (!USER_FORM_CONSTRAINTS.EMAIL_REGEX.test(form.email)) errors.email = USER_FORM_ERRORS.EMAIL_INVALID;
    if (!form.phone.trim()) errors.phone = USER_FORM_ERRORS.PHONE_REQUIRED;
    if (!form.username.trim()) errors.username = USER_FORM_ERRORS.USERNAME_REQUIRED;
    if (!form.age) errors.age = USER_FORM_ERRORS.AGE_REQUIRED;
    else if (Number(form.age) < USER_FORM_CONSTRAINTS.AGE_MIN || Number(form.age) > USER_FORM_CONSTRAINTS.AGE_MAX) errors.age = USER_FORM_ERRORS.AGE_INVALID;
    if (!form.gender) errors.gender = USER_FORM_ERRORS.GENDER_REQUIRED;
    if (!form.companyName.trim()) errors.companyName = USER_FORM_ERRORS.COMPANY_REQUIRED;
    if (!form.department) errors.department = USER_FORM_ERRORS.DEPARTMENT_REQUIRED;
    if (!form.addressLine.trim()) errors.addressLine = USER_FORM_ERRORS.ADDRESS_REQUIRED;
    if (!form.city.trim()) errors.city = USER_FORM_ERRORS.CITY_REQUIRED;
    if (!form.state.trim()) errors.state = USER_FORM_ERRORS.STATE_REQUIRED;
    if (!form.country.trim()) errors.country = USER_FORM_ERRORS.COUNTRY_REQUIRED;
    return errors;
}

// ── Page ───────────────────────────────────────────────────────────
export default function CreateUserPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState<FormState>({ ...USER_FORM_INITIAL });
    const [errors, setErrors] = useState<FormErrors>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const set = (field: keyof FormState) =>
        (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            setForm((prev) => ({ ...prev, [field]: e.target.value }));
            if (errors[field]) setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
        };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const errs = validate(form);
        if (Object.keys(errs).length) { setErrors(errs); return; }

        setSubmitting(true);
        setSubmitError(null);

        try {
            const res = await fetch('https://dummyjson.com/users/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    phone: form.phone,
                    username: form.username,
                    age: Number(form.age),
                    gender: form.gender,
                    role: form.role,
                    company: {
                        name: form.companyName,
                        department: form.department,
                        title: form.jobTitle,
                    },
                    address: {
                        address: form.addressLine,
                        city: form.city,
                        state: form.state,
                        country: form.country,
                    },
                }),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
            navigate('/dashboard/users');
        } catch (err: unknown) {
            setSubmitError(err instanceof Error ? err.message : USER_FORM_ERRORS.SUBMIT_FAILED);
            setSubmitting(false);
        }
    };

    return (
        <div className="uf-page">
            <div className="uf-topbar">
                <button className="uf-back-btn" onClick={() => navigate('/dashboard/users')}>
                    <BackIcon sx={{ fontSize: 15 }} />
                    {USER_FORM_LABELS.BACK_BTN}
                </button>
                <div className="uf-topbar-info">
                    <h1>{USER_FORM_LABELS.PAGE_TITLE}</h1>
                    <p>{USER_FORM_LABELS.PAGE_SUBTITLE}</p>
                </div>
            </div>

            {submitError && (
                <Alert severity="error" sx={{ borderRadius: 2 }}>{submitError}</Alert>
            )}

            <form onSubmit={handleSubmit} noValidate>
                <div className="uf-card">

                    <div>
                        <p className="uf-section-title">{USER_FORM_LABELS.SECTION_PERSONAL}</p>
                        <div className="uf-grid">
                            <FormField label="First Name" required error={errors.firstName}
                                placeholder={USER_FORM_PLACEHOLDERS.FIRST_NAME} value={form.firstName} onChange={set('firstName')} />
                            <FormField label="Last Name" required error={errors.lastName}
                                placeholder={USER_FORM_PLACEHOLDERS.LAST_NAME} value={form.lastName} onChange={set('lastName')} />
                            <FormField label="Email Address" type="email" required error={errors.email}
                                placeholder={USER_FORM_PLACEHOLDERS.EMAIL} value={form.email} onChange={set('email')} />
                            <FormField label="Phone" required error={errors.phone}
                                placeholder={USER_FORM_PLACEHOLDERS.PHONE} value={form.phone} onChange={set('phone')} />
                            <FormField label="Username" required error={errors.username}
                                placeholder={USER_FORM_PLACEHOLDERS.USERNAME} value={form.username} onChange={set('username')} />
                            <FormField label="Age" type="number" required error={errors.age}
                                placeholder={USER_FORM_PLACEHOLDERS.AGE}
                                min={USER_FORM_CONSTRAINTS.AGE_MIN} max={USER_FORM_CONSTRAINTS.AGE_MAX}
                                value={form.age} onChange={set('age')} />
                            <FormField label="Gender" type="select" required error={errors.gender}
                                options={GENDER_OPTIONS} placeholder={USER_FORM_PLACEHOLDERS.SELECT_GENDER}
                                value={form.gender} onChange={set('gender')} />
                            <FormField label="Role" type="select" required
                                options={ROLE_OPTIONS} value={form.role} onChange={set('role')} />
                        </div>
                    </div>

                    <div>
                        <p className="uf-section-title">{USER_FORM_LABELS.SECTION_COMPANY}</p>
                        <div className="uf-grid cols-3">
                            <FormField label="Company Name" required error={errors.companyName}
                                placeholder={USER_FORM_PLACEHOLDERS.COMPANY_NAME} value={form.companyName} onChange={set('companyName')} />
                            <FormField label="Department" type="select" required error={errors.department}
                                options={DEPARTMENT_OPTIONS} placeholder={USER_FORM_PLACEHOLDERS.SELECT_DEPARTMENT}
                                value={form.department} onChange={set('department')} />
                            <FormField label="Job Title"
                                placeholder={USER_FORM_PLACEHOLDERS.JOB_TITLE} value={form.jobTitle} onChange={set('jobTitle')} />
                        </div>
                    </div>

                    <div>
                        <p className="uf-section-title">{USER_FORM_LABELS.SECTION_ADDRESS}</p>
                        <div className="uf-grid">
                            <FormField label="City" required error={errors.city}
                                placeholder={USER_FORM_PLACEHOLDERS.CITY} value={form.city} onChange={set('city')} />
                            <FormField label="State" required error={errors.state}
                                placeholder={USER_FORM_PLACEHOLDERS.STATE} value={form.state} onChange={set('state')} />
                            <FormField label="Country" required error={errors.country}
                                placeholder={USER_FORM_PLACEHOLDERS.COUNTRY} value={form.country} onChange={set('country')} />
                            <FormField label="Address Line" required error={errors.addressLine}
                                placeholder={USER_FORM_PLACEHOLDERS.ADDRESS_LINE} value={form.addressLine} onChange={set('addressLine')} />
                        </div>
                    </div>

                    <div className="uf-footer">
                        <button type="submit" className="uf-submit-btn" disabled={submitting}>
                            {submitting
                                ? <><CircularProgress size={14} color="inherit" /> {USER_FORM_LABELS.SUBMITTING_BTN}</>
                                : <><PersonAddIcon sx={{ fontSize: 16 }} /> {USER_FORM_LABELS.SUBMIT_BTN}</>}
                        </button>
                        <button type="button" className="uf-cancel-btn" onClick={() => navigate('/dashboard/users')}>
                            {USER_FORM_LABELS.CANCEL_BTN}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
