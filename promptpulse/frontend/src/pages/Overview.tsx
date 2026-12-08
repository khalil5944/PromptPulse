
import { useEffect, useState } from "react";
import {
  Activity,
  Cpu,
  Users,
  Zap,
  ArrowUpRight,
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

import {
  getDashboardData,
  type DashboardData,
} from "../services/dashboardService";

// Professional blue palette
const CHART_COLORS = [
  "#2563EB",
  "#0EA5E9",
  "#60A5FA",
  "#1E40AF",
  "#93C5FD",
];

export default function Overview() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const result = await getDashboardData();
        setData(result);
      } catch (err) {
        console.error("Dashboard loading error:", err);
        setError("Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const stats = [
    {
      title: "Total Engineers",
      value: data?.engineers.length ?? "—",
      description: "Registered engineers",
      icon: Users,
    },
    {
      title: "AI Models",
      value: data?.models.length ?? "—",
      description: "Available models",
      icon: Cpu,
    },
    {
      title: "Total Tokens",
      value: data?.totalTokens.toLocaleString() ?? "—",
      description: "Current month",
      icon: Zap,
    },
    {
      title: "Usage Records",
      value: data?.usages.length ?? "—",
      description: "Total usage records",
      icon: Activity,
    },
  ];

  // Calculate token consumption per model for the current month.
  const modelUsage = data
    ? data.models.map((model) => {
        const usages = data.usages.filter((usage) => {
          const usageDate = new Date(usage.usedAt);
          const now = new Date();

          return (
            usage.modelName === model.modelName &&
            usageDate.getMonth() === now.getMonth() &&
            usageDate.getFullYear() === now.getFullYear()
          );
        });

        const totalTokens = usages.reduce(
          (total, usage) =>
            total + usage.inputTokens + usage.outputTokens,
          0
        );

        return {
          model: model.modelName,
          tokens: totalTokens,
        };
      })
    : [];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center gap-3 text-sm font-medium text-[#64748B]">
        <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#DBEAFE] border-t-[#2563EB]" />
        Loading dashboard data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm font-medium text-red-600">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Page introduction */}
      <section>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">
          Dashboard Overview
        </h1>

        <p className="mt-2 text-sm font-medium text-[#64748B]">
          Monitor your engineers, AI models and token consumption.
        </p>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#BFDBFE] hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-[#64748B]">
                  {stat.title}
                </p>

                <div className="rounded-xl bg-[#EFF6FF] p-2.5 text-[#2563EB]">
                  <Icon size={20} strokeWidth={2} />
                </div>
              </div>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#14213D]">
                {stat.value}
              </h2>

              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#94A3B8]">
                <ArrowUpRight size={14} className="text-[#2563EB]" />
                {stat.description}
              </div>
            </div>
          );
        })}
      </section>

      {/* Analytics */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* Bar chart */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm xl:col-span-2">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-[#14213D]">
              Token Consumption
            </h3>

            <p className="mt-1 text-sm font-medium text-[#94A3B8]">
              Monthly usage by AI model
            </p>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={modelUsage}
                margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E2E8F0"
                  vertical={false}
                />

                <XAxis
                  dataKey="model"
                  axisLine={{ stroke: "#CBD5E1" }}
                  tickLine={false}
                  tick={{ fill: "#64748B", fontSize: 11 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94A3B8", fontSize: 11 }}
                />

                <Tooltip
                  cursor={{ fill: "#EFF6FF" }}
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #DBEAFE",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                    color: "#14213D",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [
                    `${Number(value).toLocaleString()} tokens`,
                    "Consumption",
                  ]}
                />

                <Bar
                  dataKey="tokens"
                  fill="#2563EB"
                  radius={[7, 7, 0, 0]}
                  name="Tokens"
                  maxBarSize={65}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie chart */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
          <div>
            <h3 className="text-lg font-bold tracking-tight text-[#14213D]">
              Model Distribution
            </h3>

            <p className="mt-1 text-sm font-medium text-[#94A3B8]">
              Share of monthly token usage
            </p>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={modelUsage.filter((item) => item.tokens > 0)}
                  dataKey="tokens"
                  nameKey="model"
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                  label={({ percent }) =>
                    `${((percent ?? 0) * 100).toFixed(0)}%`
                  }
                  labelLine={{ stroke: "#94A3B8" }}
                  fill="#2563EB"
                >
                  {modelUsage
                    .filter((item) => item.tokens > 0)
                    .map((item, index) => (
                      <Cell
                        key={item.model}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                        stroke="#FFFFFF"
                        strokeWidth={2}
                      />
                    ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #DBEAFE",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                    color: "#14213D",
                    fontSize: "12px",
                  }}
                  formatter={(value) => [
                    `${Number(value).toLocaleString()} tokens`,
                    "Consumption",
                  ]}
                />

                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => (
                    <span className="text-xs font-medium text-[#64748B]">
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {modelUsage.every((item) => item.tokens === 0) && (
            <p className="text-center text-sm font-medium text-[#94A3B8]">
              No token usage recorded this month.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
