
import {
    CalendarDays,
    CheckSquare,
    FileText,
    Goal,
    LayoutDashboard,
    BarChart3,
    Settings,
    X,
} from "lucide-react";

interface SidebarProps {
    open: boolean;
    onClose: () => void;
}

const navigation = [
    { label: "Dashboard", icon: LayoutDashboard, href: "/" },
    { label: "Notes", icon: FileText, href: "/notes" },
    { label: "Calendar", icon: CalendarDays, href: "/calendar" },
    { label: "Tasks", icon: CheckSquare, href: "/tasks" },
    { label: "Goals", icon: Goal, href: "/goals" },
    { label: "Progress", icon: BarChart3, href: "/progress" },
];

export default function Sidebar({ open, onClose }: SidebarProps) {
    return (
        <>
            {open && (
                <button
                    className="sidebar-overlay"
                    onClick={onClose}
                    aria-label="Close navigation"
                />
            )}

            <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
                <div className="sidebar-header">
                    <div className="brand">
                        <div className="brand-logo">P</div>
                        <span>Productivity</span>
                    </div>

                    <button
                        className="icon-button sidebar-close"
                        onClick={onClose}
                        aria-label="Close sidebar"
                    >
                        <X size={19} />
                    </button>
                </div>

                <nav className="sidebar-navigation">
                    <p className="sidebar-section-label">WORKSPACE</p>

                    {navigation.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={onClose}
                                className={`nav-item ${index === 0 ? "nav-item-active" : ""}`}
                            >
                                <Icon size={19} strokeWidth={1.8} />
                                <span>{item.label}</span>
                            </a>
                        );
                    })}
                </nav>

                <div className="sidebar-bottom">
                    <a href="/settings" className="nav-item">
                        <Settings size={19} strokeWidth={1.8} />
                        <span>Settings</span>
                    </a>
                </div>
            </aside>
        </>
    );
}
