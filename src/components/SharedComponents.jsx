import { AVATAR_COLORS } from "../data/users";

export function Avatar({ name, id, size = 38, fontSize = 14 }) {
    const initials = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    return (
        <div style={{
            width: size, height: size, borderRadius: "50%",
            background: AVATAR_COLORS[id % AVATAR_COLORS.length],
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 800, fontSize,
            flexShrink: 0, margin: size > 50 ? "0 auto" : 0,
        }}>
            {initials}
        </div>
    );
}

export function Badge({ text, color }) {
    return (
        <span className="badge" style={{ background: color + "18", color, border: `1px solid ${color}30` }}>
      {text}
    </span>
    );
}

export function PageHeading({ title, subtitle }) {
    return (
        <div className="page-heading">
            <h2 className="page-heading__title">{title}</h2>
            {subtitle && <p className="page-heading__subtitle">{subtitle}</p>}
        </div>
    );
}
export function FormField({ label, error, children }) {
    return (
        <div className="field">
            <label className="field__label">{label}</label>
            {children}
            {error && <p className="field__error">⚠️ {error}</p>}
        </div>
    );
}

export function DeleteModal({ user, onConfirm, onCancel }) {
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
                <div className="modal-box__icon">🗑️</div>
                <h3 className="modal-box__title">Delete User?</h3>
                <p className="modal-box__message">
                    <strong>{user.name}</strong> will be permanently removed. This cannot be undone.
                </p>
                <div className="modal-box__actions">
                    <button className="btn btn--secondary" style={{ flex: 1 }} onClick={onCancel}>Cancel</button>
                    <button onClick={onConfirm} style={{ flex: 1, background: "#ef4444", color: "#fff", border: "none", padding: "10px 20px", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                        Yes, Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export function Toast({ message, type }) {
    return (
        <div className={`toast ${type === "error" ? "toast--error" : "toast--success"}`}>
            {message}
        </div>
    );
}