import {useState, useMemo} from "react";
import {useNavigate} from "react-router-dom";
import {FaUsers, FaEye, FaEdit, FaTrash, FaSearch} from "react-icons/fa";
import {Avatar, Badge, PageHeading, DeleteModal} from "../../components/SharedComponents";
import {ROLE_COLOR, ROLES} from "../../data/users";
import "./UserList.css";

const ROWS_PER_PAGE = 6;

export default function UserList({users, onDelete, darkMode}) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortBy, setSortBy] = useState("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const [deleteTarget, setDeleteTarget] = useState(null);

    const filtered = useMemo(() => {
        let result = [...users];
        if (search.trim()) {
            const q = search.toLowerCase();
            result = result.filter(
                (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
            );
        }
        if (roleFilter !== "All") result = result.filter((u) => u.role === roleFilter);
        if (statusFilter !== "All") result = result.filter((u) => u.status === statusFilter);
        if (sortBy === "a-z") result.sort((a, b) => a.name.localeCompare(b.name));
        if (sortBy === "z-a") result.sort((a, b) => b.name.localeCompare(a.name));
        if (sortBy === "newest") result.sort((a, b) => new Date(b.date) - new Date(a.date));
        if (sortBy === "oldest") result.sort((a, b) => new Date(a.date) - new Date(b.date));
        return result;
    }, [users, search, roleFilter, statusFilter, sortBy]);

    const totalPages = Math.ceil(filtered.length / ROWS_PER_PAGE);
    const visibleRows = filtered.slice(
        (currentPage - 1) * ROWS_PER_PAGE,
        currentPage * ROWS_PER_PAGE
    );
    const applyFilter = (fn) => {
        fn();
        setCurrentPage(1);
    };

    return (
        <div>
            <div className="user-list__top">
                <PageHeading
                    title={<><FaUsers style={{marginRight: 6}}/> Users</>}
                    subtitle={`${filtered.length} users found`}
                />
                <button className="btn btn--primary" onClick={() => navigate("/add-user")}>➕ Add User</button>
            </div>

            <div className="user-list__filters">
                <div style={{position: "relative", flex: 1}}>
                    <input
                        className="filter-input"
                        placeholder="Search by name or email…"
                        value={search}
                        onChange={(e) => applyFilter(() => setSearch(e.target.value))}
                    />
                    <FaSearch style={{
                        position: "absolute",
                        right: 10,
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#94a3b8"
                    }}/>
                </div>
                <select className="filter-select" value={roleFilter}
                        onChange={(e) => applyFilter(() => setRoleFilter(e.target.value))}>
                    <option value="All">All Roles</option>
                    {ROLES.map((r) => <option key={r}>{r}</option>)}
                </select>
                <select className="filter-select" value={statusFilter}
                        onChange={(e) => applyFilter(() => setStatusFilter(e.target.value))}>
                    <option value="All">All Statuses</option>
                    <option>Active</option>
                    <option>Inactive</option>
                </select>
                <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="a-z">Name A → Z</option>
                    <option value="z-a">Name Z → A</option>
                </select>
            </div>

            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                    <tr>{["#", "User", "Email", "Role", "Status", "Date", "Actions"].map((h) => <th
                        key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                    {visibleRows.map((user, i) => (
                        <tr key={user.id}>
                            <td style={{color: "#94a3b8", fontSize: 12}}>
                                {(currentPage - 1) * ROWS_PER_PAGE + i + 1}
                            </td>
                            <td>
                                <div className="table-user">
                                    <Avatar name={user.name} id={user.id}/>
                                    <div>
                                        <p className="table-user__name">{user.name}</p>
                                        <p className="table-user__phone">{user.phone}</p>
                                    </div>
                                </div>
                            </td>
                            <td style={{color: "#64748b", fontSize: 13}}>{user.email}</td>
                            <td><Badge text={user.role} color={ROLE_COLOR[user.role]}/></td>
                            <td><Badge text={user.status} color={user.status === "Active" ? "#059669" : "#d97706"}/>
                            </td>
                            <td style={{color: "#94a3b8", fontSize: 12}}>{user.date}</td>
                            <td>
                                <div className="table-actions">
                                    <button className="action-btn" style={{
                                        background: "#7c3aed18",
                                        color: "#7c3aed",
                                        borderColor: "#7c3aed25"
                                    }} onClick={() => navigate(`/users/${user.id}`)}><FaEye/></button>
                                    <button className="action-btn" style={{
                                        background: "#0284c718",
                                        color: "#0284c7",
                                        borderColor: "#0284c725"
                                    }} onClick={() => navigate(`/edit-user/${user.id}`)}><FaEdit/></button>
                                    <button className="action-btn" style={{
                                        background: "#dc262618",
                                        color: "#dc2626",
                                        borderColor: "#dc262625"
                                    }} onClick={() => setDeleteTarget(user)}><FaTrash/></button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {visibleRows.length === 0 && (
                        <tr>
                            <td colSpan={7} className="table-empty">No users match your search.</td>
                        </tr>
                    )}
                    </tbody>
                </table>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button className="page-btn" disabled={currentPage === 1}
                                onClick={() => setCurrentPage((p) => p - 1)}>← Prev
                        </button>
                        {Array.from({length: totalPages}, (_, i) => i + 1).map((n) => (
                            <button key={n} className={`page-btn ${currentPage === n ? "page-btn--active" : ""}`}
                                    onClick={() => setCurrentPage(n)}>{n}</button>
                        ))}
                        <button className="page-btn" disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage((p) => p + 1)}>Next →
                        </button>
                    </div>
                )}
            </div>

            {deleteTarget && (
                <DeleteModal user={deleteTarget} onConfirm={() => {
                    onDelete(deleteTarget.id);
                    setDeleteTarget(null);
                }} onCancel={() => setDeleteTarget(null)}/>
            )}
        </div>
    );
}