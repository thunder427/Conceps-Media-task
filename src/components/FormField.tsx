import '../styles/components/form-field.css';

// ── Types ──────────────────────────────────────────────────────────
export interface SelectOption {
    value: string;
    label: string;
}

type InputType = 'text' | 'email' | 'number' | 'password' | 'tel' | 'url';

interface BaseProps {
    /** Label shown above the control. */
    label: string;
    /** Adds a red asterisk. */
    required?: boolean;
    /** Validation error message — shown below the control. */
    error?: string;
    /** Current value. */
    value?: string;
    /** onChange handler — compatible with both input and select events. */
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    /** Disabled state. */
    disabled?: boolean;
}

interface InputFieldProps extends BaseProps {
    type?: InputType;
    placeholder?: string;
    min?: number;
    max?: number;
}

interface SelectFieldProps extends BaseProps {
    type: 'select';
    /** Array of {value, label} options. */
    options: SelectOption[];
    /** Optional first empty option text, e.g. "— Select —". Omit to start from first option. */
    placeholder?: string;
}

export type FormFieldProps = InputFieldProps | SelectFieldProps;

// ── Component ──────────────────────────────────────────────────────
export default function FormField(props: FormFieldProps) {
    const { label, required, error, value, onChange, disabled } = props;
    const hasError = Boolean(error);

    const inputCls = `ff-input${hasError ? ' ff-error' : ''}`;
    const selectCls = `ff-select${hasError ? ' ff-error' : ''}`;

    return (
        <div className="ff-field">
            <label className="ff-label">
                {label}
                {required && <span className="ff-req">*</span>}
            </label>

            {props.type === 'select' ? (
                <select
                    className={selectCls}
                    value={value ?? ''}
                    onChange={onChange}
                    disabled={disabled}
                >
                    {props.placeholder && (
                        <option value="">{props.placeholder}</option>
                    )}
                    {props.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
            ) : (
                <input
                    type={props.type ?? 'text'}
                    className={inputCls}
                    placeholder={props.placeholder}
                    value={value ?? ''}
                    onChange={onChange as React.ChangeEventHandler<HTMLInputElement>}
                    disabled={disabled}
                    min={props.min}
                    max={props.max}
                />
            )}

            {error && <span className="ff-error-msg">{error}</span>}
        </div>
    );
}
