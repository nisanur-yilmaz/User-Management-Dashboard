import {Badge, PageHeading} from "../../components/SharedComponents";
import {ROLE_COLOR, ROLE_PERMISSIONS, ROLES} from "../../data/users";
import {FiUser, FiEdit3, FiShield, FiUsers} from "react-icons/fi";
import "./Roles.css";
import {MdOutlineAdminPanelSettings} from "react-icons/md";

const ALL_PERMISSIONS = ["Add Users", "Edit Users", "Delete Users", "View", "Manage Roles"];
const ROLE_ICON = {
    Admin: <MdOutlineAdminPanelSettings />,
    Editor: <FiEdit3/>,
    Moderator: <FiUsers/>,
    User: <FiUser/>
};

export default function Roles({users}) {
    return (
        <div>
            <PageHeading
                title={<><FiShield/> Roles & Permissions</>}
                subtitle="What each role is allowed to do"
            />

            <div className="roles-grid">
                {ROLES.map((role) => (
                    <div key={role} className="role-card">
                        <div className="role-card__top">
                            <div className="role-card__left">
                                <div
                                    className="role-card__icon"
                                    style={{background: ROLE_COLOR[role] + "15"}}
                                >
                                    {ROLE_ICON[role]}
                                </div>
                                <div>
                                    <p className="role-card__name">{role}</p>
                                    <p className="role-card__count">
                                        {users.filter((u) => u.role === role).length} users
                                    </p>
                                </div>
                            </div>
                            <Badge text={role} color={ROLE_COLOR[role]}/>
                        </div>
                        <div className="role-card__perms">
                            {ALL_PERMISSIONS.map((perm) => {
                                const granted = ROLE_PERMISSIONS[role].includes(perm);
                                return (
                                    <span
                                        key={perm}
                                        className={`perm-chip ${granted ? "perm-chip--granted" : "perm-chip--denied"}`}
                                    >
                                        {granted ? "✓" : "✗"} {perm}
                                    </span>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}