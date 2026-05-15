import {useNavigate} from "react-router-dom";
import {Avatar, Badge, PageHeading} from "../../components/SharedComponents";
import {ROLE_COLOR} from "../../data/users";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";
import {MdOutlineAdminPanelSettings} from "react-icons/md";
import {PiWarningCircle} from "react-icons/pi";
import {FiUsers} from "react-icons/fi";
import {TiTickOutline} from "react-icons/ti";
import {RxDashboard} from "react-icons/rx";
import "./Dashboard.css";

export default function Dashboard({users}) {
    const navigate = useNavigate();

    const stats = {
        total: users.length,
        active: users.filter((u) => u.status === "Active").length,
        inactive: users.filter((u) => u.status === "Inactive").length,
        admins: users.filter((u) => u.role === "Admin").length,
        regulars: users.filter((u) => u.role !== "Admin").length,
    };

    const userStatusData = [
        {week: "Week 1", Active: stats.active * 0.8, Inactive: stats.inactive * 1.2},
        {week: "Week 2", Active: stats.active * 0.9, Inactive: stats.inactive * 1.1},
        {week: "Week 3", Active: stats.active * 1.0, Inactive: stats.inactive * 0.9},
        {week: "Week 4", Active: stats.active * 1.1, Inactive: stats.inactive * 1.0},
    ];

    const userRoleData = [
        {week: "Week 1", Admin: stats.admins * 1.0, Regular: stats.regulars * 0.8},
        {week: "Week 2", Admin: stats.admins * 1.1, Regular: stats.regulars * 0.9},
        {week: "Week 3", Admin: stats.admins * 0.9, Regular: stats.regulars * 1.0},
        {week: "Week 4", Admin: stats.admins * 1.0, Regular: stats.regulars * 1.1},
    ];

    return (
        <div className="page">
            <PageHeading title={<><RxDashboard/> Dashboard</>} subtitle="System overview"/>

            <div className="stat-grid">
                {[
                    {label: "Total Users", value: stats.total, color: "#7c3aed", icon: <FiUsers/>},
                    {label: "Active", value: stats.active, color: "#059669", icon: <TiTickOutline/>},
                    {label: "Inactive", value: stats.inactive, color: "#d97706", icon: <PiWarningCircle/>},
                    {label: "Admins", value: stats.admins, color: "#dc2626", icon: <MdOutlineAdminPanelSettings/>},
                ].map((card) => (
                    <div key={card.label} className="stat-card" style={{borderLeftColor: card.color}}>
                        <div>
                            <p className="stat-card__label">{card.label}</p>
                            <p className="stat-card__value" style={{color: card.color}}>{card.value}</p>
                        </div>
                        <span className="stat-card__icon">{card.icon}</span>
                    </div>
                ))}
            </div>

            <div className="dashboard__charts">
                <div className="chart-box">
                    <p className="chart-box__title">User Status Trend</p>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={userStatusData} margin={{top: 10, right: 20, left: 0, bottom: 0}}>
                            <CartesianGrid strokeDasharray="3 3"/>
                            <XAxis dataKey="week"/>
                            <YAxis/>
                            <Tooltip/>
                            <Legend/>
                            <Line type="monotone" dataKey="Active" stroke="#059669" activeDot={{r: 8}}/>
                            <Line type="monotone" dataKey="Inactive" stroke="#d97706"/>
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-box">
                    <p className="chart-box__title">User Role Trend</p>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={userRoleData} margin={{top: 10, right: 20, left: 0, bottom: 0}}>
                            <CartesianGrid strokeDasharray="3 3"/>
                            <XAxis dataKey="week"/>
                            <YAxis/>
                            <Tooltip/>
                            <Legend/>
                            <Bar dataKey="Admin" fill="#dc2626"/>
                            <Bar dataKey="Regular" fill="#7c3aed"/>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="card">
                <div className="dashboard__recent-header">
                    <p className="card__title">Recently Added</p>
                    <button className="btn btn--primary" onClick={() => navigate("/users")}>View All →</button>
                </div>
                <table className="mini-table">
                    <thead>
                    <tr>{["User", "Email", "Role", "Status"].map((h) => <th key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                    {users.slice(0, 5).map((user) => (
                        <tr key={user.id}>
                            <td>
                                <div className="mini-table__user">
                                    <Avatar name={user.name} id={user.id}/>
                                    {user.name}
                                </div>
                            </td>
                            <td style={{fontSize: 13, color: "#64748b"}}>{user.email}</td>
                            <td><Badge text={user.role} color={ROLE_COLOR[user.role]}/></td>
                            <td>
                                <Badge text={user.status} color={user.status === "Active" ? "#059669" : "#d97706"}/>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}