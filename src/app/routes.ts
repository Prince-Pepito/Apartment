import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { BuildingDetail } from "./pages/BuildingDetail";
import { RoomDetail } from "./pages/RoomDetail";
import { TenantDashboard } from "./pages/TenantDashboard";
import { AdminPanel } from "./pages/AdminPanel";
import { Contact } from "./pages/Contact";
import { Announcements } from "./pages/Announcements";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "building/:id", Component: BuildingDetail },
      { path: "building/:buildingId/room/:roomId", Component: RoomDetail },
      { path: "tenant-dashboard", Component: TenantDashboard },
      { path: "admin", Component: AdminPanel },
      { path: "contact", Component: Contact },
      { path: "announcements", Component: Announcements },
    ],
  },
]);