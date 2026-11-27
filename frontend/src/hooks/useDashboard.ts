import { useEffect, useState } from "react";
import { checkBackend } from "../services/dashboard";

export function useDashboard() {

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

    return {

        backendStatus

    };

}