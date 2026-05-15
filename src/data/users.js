export const INITIAL_USERS = [
    {
        id: 1,
        name: "Alice Johnson",
        email: "alice@mail.com",
        phone: "555-0101",
        role: "Admin",
        status: "Active",
        date: "2024-01-10"
    },
    {
        id: 2,
        name: "Bob Smith",
        email: "bob@mail.com",
        phone: "555-0102",
        role: "Editor",
        status: "Active",
        date: "2024-02-14"
    },
    {
        id: 3,
        name: "Carol White",
        email: "carol@mail.com",
        phone: "555-0103",
        role: "User",
        status: "Inactive",
        date: "2024-03-20"
    },
    {
        id: 4,
        name: "David Brown",
        email: "david@mail.com",
        phone: "555-0104",
        role: "Moderator",
        status: "Active",
        date: "2024-04-05"
    },
    {
        id: 5,
        name: "Eva Martinez",
        email: "eva@mail.com",
        phone: "555-0105",
        role: "Editor",
        status: "Active",
        date: "2024-05-01"
    },
    {
        id: 6,
        name: "Frank Wilson",
        email: "frank@mail.com",
        phone: "555-0106",
        role: "User",
        status: "Active",
        date: "2024-06-12"
    },
    {
        id: 7,
        name: "Grace Lee",
        email: "grace@mail.com",
        phone: "555-0107",
        role: "User",
        status: "Inactive",
        date: "2024-07-08"
    },
    {
        id: 8,
        name: "Henry Taylor",
        email: "henry@mail.com",
        phone: "555-0108",
        role: "Editor",
        status: "Active",
        date: "2024-08-22"
    },
    {
        id: 9,
        name: "Isla Anderson",
        email: "isla@mail.com",
        phone: "555-0109",
        role: "User",
        status: "Active",
        date: "2024-09-15"
    },
    {
        id: 10,
        name: "James Thomas",
        email: "james@mail.com",
        phone: "555-0110",
        role: "Moderator",
        status: "Active",
        date: "2024-10-03"
    },
    {
        id: 11,
        name: "Karen Jackson",
        email: "karen@mail.com",
        phone: "555-0111",
        role: "User",
        status: "Inactive",
        date: "2024-11-18"
    },
    {
        id: 12,
        name: "Leo Harris",
        email: "leo@mail.com",
        phone: "555-0112",
        role: "Editor",
        status: "Active",
        date: "2024-12-01"
    },
    {
        id: 13,
        name: "Mia Clark",
        email: "mia@mail.com",
        phone: "555-0113",
        role: "User",
        status: "Active",
        date: "2025-01-05"
    },
    {
        id: 14,
        name: "Noah Lewis",
        email: "noah@mail.com",
        phone: "555-0114",
        role: "Admin",
        status: "Active",
        date: "2025-01-20"
    },
    {
        id: 15,
        name: "Olivia Walker",
        email: "olivia@mail.com",
        phone: "555-0115",
        role: "User",
        status: "Inactive",
        date: "2025-02-10"
    },
];

export const ROLES = ["Admin", "Editor", "Moderator", "User"];

export const ROLE_COLOR = {
    Admin: "#7c3aed",
    Editor: "#0284c7",
    Moderator: "#d97706",
    User: "#475569",
};

export const ROLE_PERMISSIONS = {
    Admin: ["Add Users", "Edit Users", "Delete Users", "View", "Manage Roles"],
    Editor: ["Add Users", "Edit Users", "View"],
    Moderator: ["Edit Users", "View"],
    User: ["View"],
};

export const AVATAR_COLORS = [
    "#7c3aed", "#0284c7", "#d97706",
    "#059669", "#dc2626", "#7c3aed", "#0891b2",
];

export const INITIAL_LOGS = [
    {id: 1, by: "Alice Johnson", action: "Logged In", target: "—", time: "2025-01-15 09:00", type: "update"},
    {id: 2, by: "Alice Johnson", action: "Added User", target: "James Thomas", time: "2025-01-15 14:23", type: "add"},
    {id: 3, by: "Alice Johnson", action: "Edited User", target: "Bob Smith", time: "2025-01-14 11:10", type: "update"},
    {
        id: 4,
        by: "Alice Johnson",
        action: "Deleted User",
        target: "Old Member",
        time: "2025-01-13 09:05",
        type: "delete"
    },
];