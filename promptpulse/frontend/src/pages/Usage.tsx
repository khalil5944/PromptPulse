import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  BarChart3,
  RefreshCw,
  Search,
  Coins,
  ArrowDownToLine,
  ArrowUpFromLine,
  AlertCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

import api from "../services/api";
import type { Usage } from "../types";

const CHART_COLORS = [
  "#2563EB",
  "#0EA5E9",
  "#6366F1",
  "#14B8A6",
  "#8B5CF6",
  "#F59E0B",
];

const formatTokens = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export default function Usage() {
  const [usages, setUsages] = useState<Usage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  async function loadUsages() {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get<Usage[]>("/usages");
      setUsages(response.data);
    } catch (err) {
      console.error("Usage loading error:", err);
      setError("Unable to load usage data. Please check your backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsages();
  }, []);

  // Current month data
  const monthlyUsages = useMemo(() => {
    const now = new Date();

    return usages.filter((usage) => {
      const date = new Date(usage.usedAt);

      return (
        date.getMonth() === now.getMonth() &&
        date.getFullYear() === now.getFullYear()
      );
    });
  }, [usages]);

  // Main statistics
  const totalInputTokens = monthlyUsages.reduce(
    (total, usage) => total + usage.inputTokens,
    0
  );

  const totalOutputTokens = monthlyUsages.reduce(
    (total, usage) => total + usage.outputTokens,
    0
  );

  const totalTokens = totalInputTokens + totalOutputTokens;

  // Usage grouped by model
  const modelData = useMemo(() => {
    const grouped = new Map<string, number>();

    monthlyUsages.forEach((usage) => {
      const total = usage.inputTokens + usage.outputTokens;

      grouped.set(
        usage.modelName,
        (grouped.get(usage.modelName) || 0) + total
      );
    });

    return Array.from(grouped, ([name, tokens]) => ({
      name,
      tokens,
    })).sort((a, b) => b.tokens - a.tokens);
  }, [monthlyUsages]);

  // Usage grouped by engineer
  const engineerData = useMemo(() => {
    const grouped = new Map<string, number>();

    monthlyUsages.forEach((usage) => {
      const total = usage.inputTokens + usage.outputTokens;

      grouped.set(
        usage.engineerName,
        (grouped.get(usage.engineerName) || 0) + total
      );
    });

    return Array.from(grouped, ([name, tokens]) => ({
      name,
      tokens,
    })).sort((a, b) => b.tokens - a.tokens);
  }, [monthlyUsages]);

  // Usage grouped by day
  const dailyData = useMemo(() => {
    const grouped = new Map<string, number>();

    monthlyUsages.forEach((usage) => {
      const date = new Date(usage.usedAt);
      const day = date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });

      grouped.set(
        day,
        (grouped.get(day) || 0) +
          usage.inputTokens +
          usage.outputTokens
      );
    });

    return Array.from(grouped, ([date, tokens]) => ({
      date,
      tokens,
    }));
  }, [monthlyUsages]);

  // Search in usage history
  const filteredUsages = useMemo(() => {
    const query = search.toLowerCase().trim();

    return [...usages]
      .filter(
        (usage) =>
          usage.engineerName.toLowerCase().includes(query) ||
          usage.modelName.toLowerCase().includes(query) ||
          usage.purpose.toLowerCase().includes(query)
      )
      .sort(
        (a, b) =>
          new Date(b.usedAt).getTime() -
          new Date(a.usedAt).getTime()
      );
  }, [usages, search]);

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">
            Usage Analytics
          </h1>

          <p className="mt-2 text-sm font-medium text-[#64748B]">
            Monitor token consumption and analyze AI usage.
          </p>
        </div>

        <button
          type="button"
          onClick={loadUsages}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </section>

      {/* Error */}
      {!loading && error && (
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Total Tokens
            </p>
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Coins size={20} />
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-[#14213D]">
            {loading ? "—" : formatTokens(totalTokens)}
          </h2>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Current month
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Input Tokens
            </p>
            <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
              <ArrowDownToLine size={20} />
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-[#14213D]">
            {loading ? "—" : formatTokens(totalInputTokens)}
          </h2>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Tokens sent to AI models
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Output Tokens
            </p>
            <div className="rounded-xl bg-cyan-50 p-2.5 text-cyan-600">
              <ArrowUpFromLine size={20} />
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-[#14213D]">
            {loading ? "—" : formatTokens(totalOutputTokens)}
          </h2>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Tokens generated by AI
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Requests
            </p>
            <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
              <Activity size={20} />
            </div>
          </div>
          <h2 className="mt-4 text-2xl font-extrabold text-[#14213D]">
            {loading ? "—" : monthlyUsages.length}
          </h2>
          <p className="mt-2 text-xs text-[#94A3B8]">
            Current month requests
          </p>
        </div>
      </section>

      {/* Charts */}
      {!loading && !error && (
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Daily consumption */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm xl:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-[#EFF6FF] p-2.5 text-[#2563EB]">
                <BarChart3 size={20} />
              </div>
              <div>
                <h3 className="font-bold text-[#14213D]">
                  Daily Token Consumption
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Token usage grouped by day this month
                </p>
              </div>
            </div>

            {dailyData.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-[#94A3B8]">
                No usage data available this month.
              </div>
            ) : (
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0"
                    />
                    <XAxis
                      dataKey="date"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748B", fontSize: 11 }}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#64748B", fontSize: 11 }}
                    />
                    <Tooltip
                      cursor={{ fill: "#EFF6FF" }}
                      formatter={(value) => [
                        formatTokens(Number(value)),
                        "Tokens",
                      ]}
                      contentStyle={{
                        borderRadius: "12px",
                        border: "1px solid #E2E8F0",
                      }}
                    />
                    <Bar
                      dataKey="tokens"
                      fill="#2563EB"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={48}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          {/* Model distribution */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
            <h3 className="font-bold text-[#14213D]">
              Usage by Model
            </h3>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Token distribution
            </p>

            {modelData.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-sm text-[#94A3B8]">
                No model data available.
              </div>
            ) : (
              <>
                <div className="mt-4 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={modelData}
                        dataKey="tokens"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={82}
                        paddingAngle={4}
                      >
                        {modelData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={CHART_COLORS[index % CHART_COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(value) => [
                          formatTokens(Number(value)),
                          "Tokens",
                        ]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  {modelData.map((model, index) => (
                    <div
                      key={model.name}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor:
                              CHART_COLORS[index % CHART_COLORS.length],
                          }}
                        />
                        <span className="truncate text-xs font-medium text-[#64748B]">
                          {model.name}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#14213D]">
                        {formatTokens(model.tokens)}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Engineer consumption */}
      {!loading && !error && engineerData.length > 0 && (
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <h3 className="font-bold text-[#14213D]">
            Usage by Engineer
          </h3>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Token consumption per engineer this month
          </p>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engineerData} layout="vertical">
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#E2E8F0"
                />
                <XAxis
                  type="number"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 11 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 11 }}
                />
                <Tooltip
                  formatter={(value) => [
                    formatTokens(Number(value)),
                    "Tokens",
                  ]}
                />
                <Bar
                  dataKey="tokens"
                  fill="#0EA5E9"
                  radius={[0, 6, 6, 0]}
                  maxBarSize={28}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* Usage history */}
      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">

        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#14213D]">
              Usage History
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Detailed history of AI requests
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 focus-within:border-[#93C5FD] focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={17} className="text-[#94A3B8]" />
            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search usage..."
              className="w-full bg-transparent text-sm text-[#334155] outline-none placeholder:text-[#94A3B8] sm:w-48"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex h-40 items-center justify-center gap-3 text-sm text-[#64748B]">
            <RefreshCw size={18} className="animate-spin text-[#2563EB]" />
            Loading usage history...
          </div>
        ) : !error && filteredUsages.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#94A3B8]">
            No usage records found.
          </div>
        ) : !error ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="bg-[#F8FAFC]">
                <tr className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="px-6 py-4">Engineer</th>
                  <th className="px-6 py-4">Model</th>
                  <th className="px-6 py-4">Input Tokens</th>
                  <th className="px-6 py-4">Output Tokens</th>
                  <th className="px-6 py-4">Total</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredUsages.map((usage) => (
                  <tr
                    key={usage.id}
                    className="transition-colors hover:bg-[#F8FAFC]"
                  >
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-[#14213D]">
                        {usage.engineerName}
                      </p>
                      <p className="mt-1 max-w-48 truncate text-xs text-[#94A3B8]">
                        {usage.purpose}
                      </p>
                    </td>

                    <td className="px-6 py-5">
                      <span className="rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
                        {usage.modelName}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm font-medium text-[#64748B]">
                      {formatTokens(usage.inputTokens)}
                    </td>

                    <td className="px-6 py-5 text-sm font-medium text-[#64748B]">
                      {formatTokens(usage.outputTokens)}
                    </td>

                    <td className="px-6 py-5 text-sm font-extrabold text-[#14213D]">
                      {formatTokens(
                        usage.inputTokens + usage.outputTokens
                      )}
                    </td>

                    <td className="px-6 py-5 text-xs font-medium text-[#64748B]">
                      {formatDate(usage.usedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        {!loading && !error && filteredUsages.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
            <p className="text-xs font-medium text-[#64748B]">
              Showing {filteredUsages.length} of {usages.length} records
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
