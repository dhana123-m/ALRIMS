import {
Droplets,
Mountain,
Route,
ShieldCheck,
MapPinned,
Gauge
} from "lucide-react";

import StatCard from "../../components/cards/StatCard";
import MissionStatus from "../../components/dashboard/MissionStatus";
import AlertPanel from "../../components/dashboard/AlertPanel";
import MapPanel from "../../components/dashboard/MapPanel";
import RecentMissionTable from "../../components/dashboard/RecentMissionTable";
import MissionChart from "../../components/charts/MissionChart";
import { useEffect, useState } from "react";
import { checkBackend } from "../../services/dashboard";

export default function Dashboard(){

    const [backendStatus, setBackendStatus] = useState("Checking...");

    useEffect(() => {

    checkBackend()
        .then(() => {
            setBackendStatus("🟢 Connected");
        })
        .catch(() => {
            setBackendStatus("🔴 Offline");
        });

}, []);

return (
  <div className="space-y-6">

    {/* Backend Status */}
    <div className="bg-[#101B33] p-5 rounded-xl">
      <h2 className="text-lg font-bold">
        Backend Status
      </h2>

      <p
        className={`mt-2 ${
          backendStatus.includes("Connected")
            ? "text-green-400"
            : "text-red-400"
        }`}
      >
        {backendStatus}
      </p>
    </div>

    {/* Statistics */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

      <StatCard
        title="Ice Confidence"
        value="92%"
        color="text-cyan-400"
        icon={<Mountain size={35} />}
      />

      <StatCard
        title="Landing Sites"
        value="14"
        color="text-green-400"
        icon={<MapPinned size={35} />}
      />

      <StatCard
        title="Hazard Zones"
        value="27"
        color="text-red-400"
        icon={<ShieldCheck size={35} />}
      />

      <StatCard
        title="Mission Success"
        value="96%"
        color="text-blue-400"
        icon={<Gauge size={35} />}
      />

      <StatCard
        title="Water Yield"
        value="185 Tons"
        color="text-cyan-400"
        icon={<Droplets size={35} />}
      />

      <StatCard
        title="Rover Distance"
        value="12.4 km"
        color="text-yellow-400"
        icon={<Route size={35} />}
      />

    </div>

    {/* Map + Status */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">

      <div className="xl:col-span-2">
        <MapPanel />
      </div>

      <MissionStatus />

    </div>

    {/* Chart + Alerts */}
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

      <MissionChart />

      <AlertPanel />

    </div>

    {/* Recent Missions */}
    <RecentMissionTable />

  </div>
);

}