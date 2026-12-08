
import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bot,
  Bell,
  Database,
  Server,
  Save,
  RotateCcw,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Globe,
  Info,
} from "lucide-react";

export default function Settings() {
  const [appName, setAppName] = useState("PromptPulse");
  const [description, setDescription] = useState(
    "AI Token Usage Monitoring Platform"
  );

  const [provider, setProvider] = useState("Ollama");
  const [model, setModel] = useState("qwen3:0.6b");
  const [temperature, setTemperature] = useState(0.7);

  const [alertThreshold, setAlertThreshold] = useState(80);
  const [enableNotifications, setEnableNotifications] = useState(true);
  const [quotaAlerts, setQuotaAlerts] = useState(true);
  const [usageAlerts, setUsageAlerts] = useState(true);

  const [saved, setSaved] = useState(false);

  function handleSave() {
    const settings = {
      appName,
      description,
      provider,
      model,
      temperature,
      alertThreshold,
      enableNotifications,
      quotaAlerts,
      usageAlerts,
    };

    localStorage.setItem(
      "promptpulse-settings",
      JSON.stringify(settings)
    );

    setSaved(true);

    setTimeout(() => setSaved(false), 3000);
  }

  function handleReset() {
    setAppName("PromptPulse");
    setDescription("AI Token Usage Monitoring Platform");
    setProvider("Ollama");
    setModel("qwen3:0.6b");
    setTemperature(0.7);
    setAlertThreshold(80);
    setEnableNotifications(true);
    setQuotaAlerts(true);
    setUsageAlerts(true);

    localStorage.removeItem("promptpulse-settings");
    setSaved(false);
  }

  const inputClass =
    "w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#334155] outline-none transition focus:border-[#93C5FD] focus:ring-2 focus:ring-blue-100";

  const sectionClass =
    "rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm";

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">
            Settings
          </h1>

          <p className="mt-2 text-sm font-medium text-[#64748B]">
            Configure your PromptPulse application and preferences.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#64748B] transition hover:bg-[#F8FAFC]"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
          >
            {saved ? (
              <CheckCircle2 size={17} />
            ) : (
              <Save size={17} />
            )}
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </section>

      {/* Success message */}
      {saved && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
          <CheckCircle2 size={19} />
          Settings saved successfully in your browser.
        </div>
      )}

      {/* General settings */}
      <section className={sectionClass}>
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-[#EFF6FF] p-2.5 text-[#2563EB]">
            <SettingsIcon size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#14213D]">
              General Settings
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Basic application configuration
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              Application Name
            </label>
            <input
              value={appName}
              onChange={(e) => setAppName(e.target.value)}
              className={inputClass}
              placeholder="Application name"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              Description
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
              placeholder="Application description"
            />
          </div>
        </div>
      </section>

      {/* AI Configuration */}
      <section className={sectionClass}>
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-purple-50 p-2.5 text-purple-600">
            <Bot size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#14213D]">
              AI Configuration
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Language model and generation parameters
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              AI Provider
            </label>

            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              className={inputClass}
            >
              <option value="Ollama">Ollama</option>
              <option value="OpenAI">OpenAI</option>
              <option value="Anthropic">Anthropic</option>
              <option value="DeepSeek">DeepSeek</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              Model Name
            </label>

            <input
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className={inputClass}
              placeholder="e.g. qwen3:0.6b"
            />
          </div>
        </div>

        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-semibold text-[#334155]">
              Temperature
            </label>

            <span className="rounded-lg bg-[#EFF6FF] px-3 py-1 text-sm font-bold text-[#2563EB]">
              {temperature.toFixed(1)}
            </span>
          </div>

          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={temperature}
            onChange={(e) => setTemperature(Number(e.target.value))}
            className="w-full cursor-pointer accent-[#2563EB]"
          />

          <div className="mt-2 flex justify-between text-xs text-[#94A3B8]">
            <span>Precise (0)</span>
            <span>Balanced (1)</span>
            <span>Creative (2)</span>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#F8FAFC] p-4">
          <Info size={18} className="mt-0.5 shrink-0 text-[#2563EB]" />
          <p className="text-xs leading-5 text-[#64748B]">
            These are interface preferences only. They are saved locally
            and do not currently modify the Spring AI or Ollama configuration.
          </p>
        </div>
      </section>

      {/* Notifications */}
      <section className={sectionClass}>
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-orange-50 p-2.5 text-orange-600">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#14213D]">
              Usage & Notifications
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Configure consumption alerts
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#334155]">
                Enable Notifications
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Enable application notification preferences
              </p>
            </div>

            <input
              type="checkbox"
              checked={enableNotifications}
              onChange={(e) => setEnableNotifications(e.target.checked)}
              className="h-5 w-5 accent-[#2563EB]"
            />
          </div>

          <div className="border-t border-[#E2E8F0]" />

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#334155]">
                Quota Alerts
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Alert when an engineer approaches their quota
              </p>
            </div>

            <input
              type="checkbox"
              checked={quotaAlerts}
              disabled={!enableNotifications}
              onChange={(e) => setQuotaAlerts(e.target.checked)}
              className="h-5 w-5 accent-[#2563EB] disabled:opacity-40"
            />
          </div>

          <div className="border-t border-[#E2E8F0]" />

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#334155]">
                Usage Alerts
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Monitor high token consumption
              </p>
            </div>

            <input
              type="checkbox"
              checked={usageAlerts}
              disabled={!enableNotifications}
              onChange={(e) => setUsageAlerts(e.target.checked)}
              className="h-5 w-5 accent-[#2563EB] disabled:opacity-40"
            />
          </div>

          <div className="border-t border-[#E2E8F0]" />

          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-[#334155]">
                Alert Threshold
              </label>

              <span className="rounded-lg bg-orange-50 px-3 py-1 text-sm font-bold text-orange-600">
                {alertThreshold}%
              </span>
            </div>

            <input
              type="range"
              min="50"
              max="100"
              step="5"
              value={alertThreshold}
              onChange={(e) =>
                setAlertThreshold(Number(e.target.value))
              }
              className="w-full cursor-pointer accent-[#2563EB]"
            />

            <div className="mt-2 flex justify-between text-xs text-[#94A3B8]">
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>
        </div>
      </section>

      {/* System information */}
      <section className={sectionClass}>
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
            <Server size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[#14213D]">
              System Information
            </h2>
            <p className="mt-1 text-xs text-[#94A3B8]">
              PromptPulse technical environment
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[
            {
              icon: Server,
              name: "Backend",
              value: "Spring Boot",
              detail: "Port 8080",
            },
            {
              icon: Database,
              name: "Database",
              value: "MySQL",
              detail: "Relational database",
            },
            {
              icon: Cpu,
              name: "AI Engine",
              value: "Ollama",
              detail: "qwen3:0.6b",
            },
            {
              icon: Globe,
              name: "MCP Server",
              value: "Streamable HTTP",
              detail: "Port 8081",
            },
          ].map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.name}
                className="flex items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div className="rounded-xl bg-white p-3 text-[#2563EB] shadow-sm">
                  <Icon size={20} />
                </div>

                <div>
                  <p className="text-xs font-medium text-[#94A3B8]">
                    {service.name}
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#14213D]">
                    {service.value}
                  </p>

                  <p className="mt-1 text-xs text-[#64748B]">
                    {service.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#F0FDF4] p-4">
          <ShieldCheck size={20} className="shrink-0 text-green-600" />
          <div>
            <p className="text-sm font-semibold text-green-700">
              Application Configuration
            </p>
            <p className="mt-1 text-xs text-green-600">
              Technical information displayed from the configured project environment.
              Live service health checks are not implemented yet.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom save button */}
      <div className="flex justify-end pb-4">
        <button
          type="button"
          onClick={handleSave}
          className="flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
        >
          <Save size={17} />
          Save All Settings
        </button>
      </div>
    </div>
  );
}
