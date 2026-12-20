
import { Menu, Search, Bell, Plus } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";

interface HeaderProps {
    onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
    return (
        <header className="app-header">
            <div className="header-left">
                <button
                    className="icon-button"
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                >
                    <Menu size={21} />
                </button>

                <span className="header-page-title">Dashboard</span>
            </div>

            <div className="header-actions">
                <button className="header-search" aria-label="Search">
                    <Search size={17} />
                    <span>Search anything...</span>
                    <kbd>Ctrl K</kbd>
                </button>

                <button className="icon-button" aria-label="Notifications">
                    <Bell size={19} />
                </button>

                <ThemeToggle />

                <button className="header-add-button">
                    <Plus size={18} />
                    <span>New task</span>
                </button>

                <div className="user-avatar" title="User profile">
                    P
                </div>
            </div>
        </header>
    );
}
