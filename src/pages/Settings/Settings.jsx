import {useState} from "react";
import {PageHeading, FormField} from "../../components/SharedComponents";
import {FiUser, FiLock, FiSave, FiKey, FiSettings} from "react-icons/fi";
import {LiaTimesSolid} from "react-icons/lia";
import {TiTickOutline} from "react-icons/ti";
import "./Settings.css";

const TABS = [
    {id: "profile", label: "Profile", icon: <FiUser/>},
    {id: "password", label: "Password", icon: <FiLock/>},
];

export default function Settings({onToast}) {
    const [activeTab, setActiveTab] = useState("profile");
    const [profile, setProfile] = useState({name: "Alice Johnson", email: "alice@mail.com"});
    const [passwords, setPasswords] = useState({current: "", new: "", confirm: ""});

    const saveProfile = (e) => {
        e.preventDefault();
        onToast(<>
            <TiTickOutline/> Profile updated successfully!
        </>);
    };

    const savePassword = (e) => {
        e.preventDefault();
        if (passwords.new.length < 6) return onToast(<>
            <LiaTimesSolid/> Password must be at least 6 characters.
        </>, "error");
        if (passwords.new !== passwords.confirm) return onToast(<>
            <LiaTimesSolid/> Passwords do not match.
        </>, "error");
        setPasswords({current: "", new: "", confirm: ""});
        onToast(<>
            <TiTickOutline/> Password changed successfully!
        </>);
    };

    return (
        <div>
            <PageHeading
                title={<> <FiSettings/> Settings</>}
                subtitle="Manage your profile and preferences"
            />

            <div className="settings__tabs">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        className={`tab-btn ${activeTab === tab.id ? "tab-btn--active" : ""}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span className="tab-btn__icon">{tab.icon}</span> {tab.label}
                    </button>
                ))}
            </div>

            <div className="settings-panel">
                {activeTab === "profile" && (
                    <form onSubmit={saveProfile}>
                        <p className="settings-panel__title">Profile Information</p>
                        <FormField label="Display Name">
                            <input
                                className="field__input"
                                value={profile.name}
                                onChange={(e) => setProfile((p) => ({...p, name: e.target.value}))}
                            />
                        </FormField>
                        <FormField label="Email Address">
                            <input
                                className="field__input"
                                value={profile.email}
                                onChange={(e) => setProfile((p) => ({...p, email: e.target.value}))}
                            />
                        </FormField>
                        <button type="submit" className="btn btn--primary btn--full">
                            <FiSave/> Save Profile
                        </button>
                    </form>
                )}

                {activeTab === "password" && (
                    <form onSubmit={savePassword}>
                        <p className="settings-panel__title">Change Password</p>
                        {[
                            {key: "current", label: "Current Password"},
                            {key: "new", label: "New Password"},
                            {key: "confirm", label: "Confirm New Password"},
                        ].map(({key, label}) => (
                            <FormField key={key} label={label}>
                                <input
                                    type="password"
                                    className="field__input"
                                    placeholder={label}
                                    value={passwords[key]}
                                    onChange={(e) => setPasswords((p) => ({...p, [key]: e.target.value}))}
                                />
                            </FormField>
                        ))}
                        <button type="submit" className="btn btn--primary btn--full">
                            <FiKey/> Update Password
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}