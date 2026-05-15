import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {Avatar, Badge, PageHeading, DeleteModal} from "../../components/SharedComponents";
import {ROLE_COLOR, ROLE_PERMISSIONS} from "../../data/users";
import {
    FaUserCircle, FaIdBadge, FaEnvelope, FaPhone, FaUserTag,
    FaBolt, FaCalendarAlt, FaLock, FaEdit, FaTrash
} from "react-icons/fa";
import "./UserProfile.css";

export default function UserProfile({user, onDelete}) {
    const navigate = useNavigate();
    const [showDelete, setShowDelete] = useState(false);

    if (!user) {
        return (
            <div className="profile-not-found">
                <p>User not found.</p>
                <button className="btn btn--primary" onClick={() => navigate("/users")}>Back to Users</button>
            </div>
        );
    }

    const infoRows = [
        {icon: <FaIdBadge color="#0284c7"/>, label: "Full Name", value: user.name},
        {icon: <FaEnvelope color="#0284c7"/>, label: "Email", value: user.email},
        {icon: <FaPhone color="#059669"/>, label: "Phone", value: user.phone},
        {icon: <FaUserTag color="#f59e0b"/>, label: "Role", value: user.role},
        {icon: <FaBolt color="#f97316"/>, label: "Status", value: user.status},
        {icon: <FaCalendarAlt color="#64748b"/>, label: "Member Since", value: user.date},
    ];

    return (
        <div>
            <PageHeading
                title={
                    <span style={{display: 'flex', alignItems: 'center', gap: 6}}>
                        <FaUserCircle size={24} color="#A5B4FC"/> User Profile
                    </span>
                }
                subtitle="Full user details"
            />
            <button className="btn btn--secondary" style={{marginBottom: 22}} onClick={() => navigate("/users")}>
                ← Back to Users
            </button>

            <div className="profile-card">
                <div className="profile-card__header">
                    <Avatar name={user.name} id={user.id} size={76} fontSize={28}/>
                    <h2 className="profile-card__name">{user.name}</h2>
                    <p className="profile-card__email">{user.email}</p>
                    <div className="profile-card__badges">
                        <Badge text={user.role} color={ROLE_COLOR[user.role]}/>
                        <Badge text={user.status} color={user.status === "Active" ? "#059669" : "#d97706"}/>
                    </div>
                </div>

                {infoRows.map(({icon, label, value}) => (
                    <div key={label} className="info-row">
                        <span className="info-row__label">{icon} {label}</span>
                        <span className="info-row__value">{value || "—"}</span>
                    </div>
                ))}

                <div className="permissions-box">
                    <p className="permissions-box__title">
                        <FaLock style={{marginRight: 4, color: "#7c3aed"}}/> Permissions for {user.role}
                    </p>
                    <div className="permissions-box__list">
                        {ROLE_PERMISSIONS[user.role]?.map((p) => (
                            <span key={p} className="permission-chip">✓ {p}</span>
                        ))}
                    </div>
                </div>

                <div className="profile-card__actions">
                    <button className="btn btn--primary" style={{flex: 1}}
                            onClick={() => navigate(`/edit-user/${user.id}`)}>
                        <FaEdit style={{marginRight: 4}}/> Edit
                    </button>
                    <button className="btn btn--danger" style={{flex: 1}} onClick={() => setShowDelete(true)}>
                        <FaTrash style={{marginRight: 4}}/> Delete
                    </button>
                </div>
            </div>

            {showDelete && (
                <DeleteModal
                    user={user}
                    onConfirm={() => {
                        onDelete(user.id);
                        navigate("/users");
                    }}
                    onCancel={() => setShowDelete(false)}
                />
            )}
        </div>
    );
}