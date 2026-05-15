import {useState, useEffect} from "react";
import {BrowserRouter, Routes, Route, useParams, useNavigate} from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import {Toast} from "./components/SharedComponents";
import Dashboard from "./pages/Dashboard/Dashboard";
import UserList from "./pages/UserList/UserList";
import UserForm from "./pages/UserForm/UserForm";
import UserProfile from "./pages/UserProfile/UserProfile";
import Roles from "./pages/Roles/Roles";
import AuditLog from "./pages/AuditLog/AuditLog";
import Settings from "./pages/Settings/Settings";
import {INITIAL_USERS, INITIAL_LOGS} from "./data/users";

export default function App() {
    const [users, setUsers] = useState(INITIAL_USERS);
    const [logs, setLogs] = useState(INITIAL_LOGS);
    const [toast, setToast] = useState(null);


    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        document.body.classList.toggle("dark", darkMode);
    }, [darkMode]);

    const showToast = (message, type = "success") => {
        setToast({message, type});
        setTimeout(() => setToast(null), 3000);
    };

    const addLog = (action, target, type) => {
        setLogs((prev) => [{
            id: Date.now(), by: "Alice Johnson", action, target,
            time: new Date().toLocaleString("en-US"), type,
        }, ...prev]);
    };

    const addUser = (data) => {
        setUsers((prev) => [{...data, id: Date.now(), date: new Date().toISOString().slice(0, 10)}, ...prev]);
        addLog("Added User", data.name, "add");
        showToast("✅ User added successfully!");
    };

    const updateUser = (updated) => {
        setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
        addLog("Edited User", updated.name, "update");
        showToast("✅ User updated successfully!");
    };

    const deleteUser = (id) => {
        const target = users.find((u) => u.id === id);
        setUsers((prev) => prev.filter((u) => u.id !== id));
        addLog("Deleted User", target?.name, "delete");
        showToast("🗑️ User deleted.", "error");
    };

    return (
        <BrowserRouter>
            <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode(!darkMode)}/>

            <div className="page">
                <Routes>
                    <Route path="/" element={<Dashboard users={users}/>}/>
                    <Route path="/users" element={<UserList users={users} onDelete={deleteUser}/>}/>
                    <Route path="/add-user" element={<AddWrapper onAdd={addUser}/>}/>
                    <Route path="/edit-user/:id" element={<EditWrapper users={users} onUpdate={updateUser}/>}/>
                    <Route path="/users/:id" element={<ProfileWrapper users={users} onDelete={deleteUser}/>}/>
                    <Route path="/roles" element={<Roles users={users}/>}/>
                    <Route path="/audit-log" element={<AuditLog logs={logs}/>}/>
                    <Route path="/settings" element={<Settings onToast={showToast}/>}/>
                </Routes>
            </div>
            {toast && <Toast message={toast.message} type={toast.type}/>}
        </BrowserRouter>
    );
}

function AddWrapper({onAdd}) {
    const navigate = useNavigate();
    return <UserForm existingUser={null} onSave={(d) => {
        onAdd(d);
        navigate("/users");
    }} onCancel={() => navigate("/users")}/>;
}

function EditWrapper({users, onUpdate}) {
    const {id} = useParams();
    const navigate = useNavigate();
    const user = users.find((u) => u.id === Number(id));
    return <UserForm existingUser={user} onSave={(d) => {
        onUpdate(d);
        navigate("/users");
    }} onCancel={() => navigate("/users")}/>;
}


function ProfileWrapper({users, onDelete}) {
    const {id} = useParams();
    return <UserProfile user={users.find((u) => u.id === Number(id))} onDelete={onDelete}/>;
}