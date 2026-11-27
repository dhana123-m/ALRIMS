import { Bell, UserCircle } from "lucide-react";

export default function TopNavbar() {

    return (

        <header className="h-20 bg-[#091224] border-b border-slate-700 flex justify-between items-center px-8">

            <div>

<h2 className="text-2xl font-bold">

ALRIMS

</h2>

<p className="text-gray-400">

AI-Powered Lunar Resource Intelligence

</p>

<p className="text-blue-400 text-sm">

Mission Control Center

</p>

</div>

            <div className="flex items-center gap-6">

                <div className="bg-green-600 px-4 py-2 rounded-full">

                    ONLINE

                </div>

                <Bell />

                <UserCircle size={35} />

            </div>

        </header>

    );

}