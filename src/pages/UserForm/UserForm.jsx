import {useState} from "react";
import {PageHeading, FormField} from "../../components/SharedComponents";
import {ROLES} from "../../data/users";
import {FiSave, FiUserPlus} from "react-icons/fi";
import "./UserForm.css";

export default function UserForm({existingUser, onSave, onCancel}) {
    const [form, setForm] = useState({
        name: existingUser?.name ?? "",
        email: existingUser?.email ?? "",
        phone: existingUser?.phone ?? "",
        password: "",
        role: existingUser?.role ?? "User",
        status: existingUser?.status ?? "Active",
    });
    const [errors, setErrors] = useState({});

    const handleChange = (field, value) => {
        setForm((prev) => ({...prev, [field]: value}));
        if (errors[field]) setErrors((prev) => ({...prev, [field]: ""}));
    };

    const validate = () => {
        const e = {};
        if (!form.name.trim()) e.name = "Name is required.";
        if (!form.email.trim()) e.email = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address.";
        if (!existingUser && !form.password) e.password = "Password is required.";
        if (form.password && form.password.length < 6) e.password = "Password must be at least 6 characters.";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;
        if (existingUser) {
            onSave({
                ...existingUser,
                name: form.name,
                email: form.email,
                phone: form.phone,
                role: form.role,
                status: form.status
            });
        } else {
            onSave({name: form.name, email: form.email, phone: form.phone, role: form.role, status: form.status});
        }
    };

    const isEditing = !!existingUser;

    return (
        <div>
            <PageHeading
                title={isEditing ? <><FiUserPlus /> Edit User</> : <><FiUserPlus /> Add User</>}
                subtitle={isEditing ? `Editing "${existingUser.name}"` : "Fill in the form and click Save."}
            />
            <div className="form-card">
                <form onSubmit={handleSubmit} noValidate>

                    <FormField label="Full Name *" error={errors.name}>
                        <input className={`field__input ${errors.name ? "field__input--error" : ""}`} value={form.name}
                               onChange={(e) => handleChange("name", e.target.value)} placeholder="e.g. Alice Johnson"/>
                    </FormField>

                    <FormField label="Email *" error={errors.email}>
                        <input type="email" className={`field__input ${errors.email ? "field__input--error" : ""}`}
                               value={form.email} onChange={(e) => handleChange("email", e.target.value)}
                               placeholder="alice@example.com"/>
                    </FormField>

                    <FormField label="Phone">
                        <input className="field__input" value={form.phone}
                               onChange={(e) => handleChange("phone", e.target.value)} placeholder="555-0100"/>
                    </FormField>

                    <FormField label={isEditing ? "Password (leave blank to keep unchanged)" : "Password *"}
                               error={errors.password}>
                        <input type="password"
                               className={`field__input ${errors.password ? "field__input--error" : ""}`}
                               value={form.password} onChange={(e) => handleChange("password", e.target.value)}
                               placeholder="At least 6 characters"/>
                    </FormField>

                    <div className="form-card__two-col">
                        <FormField label="Role">
                            <select className="field__input" value={form.role}
                                    onChange={(e) => handleChange("role", e.target.value)}>
                                {ROLES.map((r) => <option key={r}>{r}</option>)}
                            </select>
                        </FormField>
                        <FormField label="Status">
                            <select className="field__input" value={form.status}
                                    onChange={(e) => handleChange("status", e.target.value)}>
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>
                        </FormField>
                    </div>

                    <div className="form-card__actions">
                        <button type="button" className="btn btn--secondary" style={{flex: 1}}
                                onClick={onCancel}>Cancel
                        </button>
                        <button type="submit" className="btn btn--primary" style={{flex: 2}}>
                            {isEditing ? <><FiSave /> Save Changes</> : <><FiUserPlus /> Add User</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}