import { NavLink } from "react-router-dom";
import { RxDashboard } from "react-icons/rx";
import {FaUsers} from "react-icons/fa";
import { FiShield, FiSettings, FiUserPlus } from "react-icons/fi";
import { HiOutlineClipboardList } from "react-icons/hi";
import { CiLight } from "react-icons/ci";
import { MdOutlineDarkMode } from "react-icons/md";
import "./Navbar.css";

const NAV_LINKS = [
    { path: "/", icon: <RxDashboard />, label: "Dashboard" },
    { path: "/users", icon: <FaUsers />, label: "Users" },
    { path: "/add-user", icon: <FiUserPlus />, label: "Add User" },
    { path: "/roles", icon: <FiShield />, label: "Roles & Permissions" },
    { path: "/audit-log", icon: <HiOutlineClipboardList />, label: "Audit Log" },
    { path: "/settings", icon: <FiSettings />, label: "Settings" },
];

export default function Navbar({ darkMode, onToggleDark }) {
    return (
        <header className={`navbar ${darkMode ? "navbar--dark" : ""}`}>
            <div className="navbar__left">
                <div className="navbar__logo">⬡ User System</div>
                {NAV_LINKS.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        end={link.path === "/"}
                        className={({ isActive }) =>
                            isActive
                                ? "navbar__link navbar__link--active"
                                : "navbar__link"
                        }
                    >
                        <span className="navbar__icon">{link.icon}</span>
                        <span className="navbar__label">{link.label}</span>
                    </NavLink>
                ))}
            </div>

            <div className="navbar__right">
                <button className="light-dark-button" onClick={onToggleDark}>
                    {darkMode
                        ? <><CiLight /> Light</>
                        : <><MdOutlineDarkMode /> Dark</>}
                </button>
            </div>
        </header>
    );
}