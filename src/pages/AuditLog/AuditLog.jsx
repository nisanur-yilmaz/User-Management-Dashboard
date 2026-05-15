import {PageHeading} from "../../components/SharedComponents";
import "./AuditLog.css";
import {HiOutlineClipboardList} from "react-icons/hi";

const TYPE_COLOR = {add: "#059669", update: "#7c3aed", delete: "#dc2626"};

export default function AuditLog({logs}) {
    return (
        <div>
            <PageHeading
                title={<> <HiOutlineClipboardList/> Audit Log</>}
                subtitle="Full history of all actions in the system"
            />
            <div className="audit-wrapper">
                <table className="audit-table">
                    <thead>
                    <tr>{["#", "Performed By", "Action", "Target", "Time"].map((h) => <th key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                    {logs.map((log, i) => {
                        const color = TYPE_COLOR[log.type] || "#64748b";
                        return (
                            <tr key={log.id}>
                                <td style={{color: "#94a3b8", fontSize: 12}}>{i + 1}</td>
                                <td className="audit-table__by">{log.by}</td>
                                <td><span className="action-chip"
                                          style={{background: color + "18", color}}>{log.action}</span></td>
                                <td className="audit-table__target">{log.target}</td>
                                <td className="audit-table__time">{log.time}</td>
                            </tr>
                        );
                    })}
                    {logs.length === 0 && (
                        <tr>
                            <td colSpan={5} className="audit-empty">No activity recorded yet.</td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}