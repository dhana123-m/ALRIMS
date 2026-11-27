import {
    LayoutDashboard,
    Mountain,
    TriangleAlert,
    MapPinned,
    Route,
    Droplets,
    Globe,
    Bot,
    Settings
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useState } from "react";

const menu = [
    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard"
    },
    {
        title: "Ice Detection",
        icon: Mountain,
        path: "/ice-detection"
    },
    {
        title: "Hazard Analysis",
        icon: TriangleAlert,
        path: "/hazard-analysis"
    },
    {
        title: "Landing Sites",
        icon: MapPinned,
        path: "/landing-sites"
    },
    {
        title: "Rover Planner",
        icon: Route,
        path: "/rover-planner"
    },
    {
        title: "Resource Estimation",
        icon: Droplets,
        path: "/resource-estimation"
    },
    {
        title: "Digital Twin",
        icon: Globe,
        path: "/digital-twin"
    },
    {
        title: "Mission Commander",
        icon: Bot,
        path: "/mission-commander"
    },
    {
        title: "Settings",
        icon: Settings,
        path: "/settings"
    }
];

export default function Sidebar() {

    // ✅ State must be inside the component
    const [collapsed, setCollapsed] = useState(false);

    return (

        <aside
            className={`
                ${collapsed ? "w-20" : "w-72"}
                bg-[#0A1328]
                border-r
                border-slate-700
                transition-all
                duration-300
                min-h-screen
            `}
        >

            {/* Collapse Button */}
            <div className="flex justify-end p-4">

                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="text-white text-2xl hover:text-blue-400"
                >
                    ☰
                </button>

            </div>

            {/* Logo */}
            <div className="text-center pb-8">

                {!collapsed && (
                    <>
                        <h1 className="text-3xl font-bold text-blue-500">
                            ALRIMS
                        </h1>

                        <p className="text-gray-400 mt-2">
                            AI Lunar Mission System
                        </p>
                    </>
                )}

            </div>

            {/* Navigation */}
            <nav className="space-y-2 px-3">

                {menu.map((item) => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.title}
                            to={item.path}
                            className={({ isActive }) =>
                                `
                                flex
                                items-center
                                ${collapsed ? "justify-center" : "gap-3"}
                                p-3
                                rounded-xl
                                transition
                                ${
                                    isActive
                                        ? "bg-blue-600"
                                        : "hover:bg-slate-800"
                                }
                                `
                            }
                        >

                            <Icon size={22} />

                            {!collapsed && (
                                <span>{item.title}</span>
                            )}

                        </NavLink>

                    );

                })}

            </nav>

        </aside>

    );
}