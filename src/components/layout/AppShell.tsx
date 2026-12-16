
"use client";

import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

interface AppShellProps {
    children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-shell">
            <Sidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="app-main">
                <Header
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="app-content">
                    {children}
                </main>
            </div>
        </div>
    );
}
