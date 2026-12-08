import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import Overview from "./pages/Overview";
import Engineers from "./pages/Engineers";
import Models from "./pages/Models";
import Usage from "./pages/Usage";
import Assistant from "./pages/Assistant";
import Settings from "./pages/Settings";

function Placeholder({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#11131B] p-8">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-gray-400">
        This section is under development.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Overview />} />
        <Route path="engineers" element={<Engineers />} />
        <Route path="models" element={<Models />} />
        <Route path="usage" element={<Usage />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
