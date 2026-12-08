
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  Layers,
  MoreHorizontal,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";
import type { Engineer, Quota } from "../types";

interface EngineerWithQuota {
  engineer: Engineer;
  quota: Quota | null;
}

export default function Engineers() {
  const [engineers, setEngineers] = useState<EngineerWithQuota[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  async function loadEngineers() {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get<Engineer[]>("/engineers");

      const results = await Promise.all(
        response.data.map(async (engineer) => {
          try {
            const quotaResponse = await api.get<Quota>(
              `/engineers/${engineer.id}/quota`
            );

            return {
              engineer,
              quota: quotaResponse.data,
            };
          } catch (err) {
            console.error(
              `Unable to load quota for engineer ${engineer.id}:`,
              err
            );

            return {
              engineer,
              quota: null,
            };
          }
        })
      );

      setEngineers(results);
    } catch (err) {
      console.error("Engineers loading error:", err);
      setError("Unable to load engineers. Please check your backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEngineers();
  }, []);

  const filteredEngineers = useMemo(() => {
    const query = search.toLowerCase().trim();

    return engineers.filter(({ engineer }) =>
      engineer.fullName.toLowerCase().includes(query) ||
      engineer.team.toLowerCase().includes(query)
    );
  }, [engineers, search]);

  const totalEngineers = engineers.length;

  const activeEngineers = engineers.filter(
    ({ engineer }) => engineer.active
  ).length;

  const totalTeams = new Set(
    engineers.map(({ engineer }) => engineer.team)
  ).size;

  function getQuotaColor(percentage: number) {
    if (percentage >= 90) return "bg-red-500";
    if (percentage >= 75) return "bg-amber-500";
    return "bg-[#2563EB]";
  }

  function getQuotaStatus(percentage: number) {
    if (percentage >= 100) return "Exceeded";
    if (percentage >= 90) return "Critical";
    if (percentage >= 75) return "Near limit";
    return "Healthy";
  }

  function getStatusStyle(status: string) {
    switch (status) {
      case "Exceeded":
        return "bg-red-50 text-red-600";
      case "Critical":
        return "bg-red-50 text-red-600";
      case "Near limit":
        return "bg-amber-50 text-amber-700";
      default:
        return "bg-green-50 text-green-700";
    }
  }

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">
            Engineers
          </h1>

          <p className="mt-2 text-sm font-medium text-[#64748B]">
            Manage your engineering team and monitor token quotas.
          </p>
        </div>

        <button
          type="button"
          onClick={loadEngineers}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Total Engineers
            </p>

            <div className="rounded-xl bg-[#EFF6FF] p-2.5 text-[#2563EB]">
              <Users size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#14213D]">
            {loading ? "—" : totalEngineers}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#94A3B8]">
            Registered engineers
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Active Engineers
            </p>

            <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
              <UserCheck size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#14213D]">
            {loading ? "—" : activeEngineers}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#94A3B8]">
            Currently active
          </p>
        </div>

        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Teams
            </p>

            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Layers size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#14213D]">
            {loading ? "—" : totalTeams}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#94A3B8]">
            Engineering teams
          </p>
        </div>

      </section>

      {/* Engineers table */}
      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">

        {/* Table heading and search */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#14213D]">
              Engineering Team
            </h3>

            <p className="mt-1 text-sm text-[#94A3B8]">
              Overview of your registered engineers
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 focus-within:border-[#93C5FD] focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={17} className="text-[#94A3B8]" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search engineers..."
              className="w-full bg-transparent text-sm text-[#334155] outline-none placeholder:text-[#94A3B8] sm:w-48"
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex h-48 items-center justify-center gap-3 text-sm font-medium text-[#64748B]">
            <RefreshCw size={18} className="animate-spin text-[#2563EB]" />
            Loading engineers...
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="flex items-center gap-3 p-8 text-sm font-medium text-red-600">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && filteredEngineers.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <Users size={30} className="text-[#CBD5E1]" />

            <p className="font-semibold text-[#334155]">
              No engineers found
            </p>

            <p className="text-sm text-[#94A3B8]">
              Try another name or team.
            </p>
          </div>
        )}

        {/* Table */}
        {!loading && !error && filteredEngineers.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[#F8FAFC]">
                <tr className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="px-6 py-4">Engineer</th>
                  <th className="px-6 py-4">Team</th>
                  <th className="px-6 py-4">Monthly Quota</th>
                  <th className="px-6 py-4">Consumption</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredEngineers.map(({ engineer, quota }) => {
                  const percentage = Math.min(
                    Math.max(quota?.usagePercentage ?? 0, 0),
                    100
                  );

                  const status = quota
                    ? getQuotaStatus(quota.usagePercentage)
                    : "Unavailable";

                  const initials = engineer.fullName
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")
                    .toUpperCase();

                  return (
                    <tr
                      key={engineer.id}
                      className="transition-colors hover:bg-[#F8FAFC]"
                    >
                      {/* Engineer */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-sm font-bold text-[#2563EB]">
                            {initials}
                          </div>

                          <div>
                            <p className="text-sm font-bold text-[#14213D]">
                              {engineer.fullName}
                            </p>

                            <p className="mt-1 text-xs text-[#94A3B8]">
                              Engineer #{engineer.id}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Team */}
                      <td className="px-6 py-5">
                        <span className="rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
                          {engineer.team}
                        </span>
                      </td>

                      {/* Monthly quota */}
                      <td className="px-6 py-5">
                        <p className="text-sm font-semibold text-[#334155]">
                          {engineer.monthlyTokenLimit.toLocaleString()}
                        </p>

                        <p className="mt-1 text-xs text-[#94A3B8]">
                          Tokens / month
                        </p>
                      </td>

                      {/* Consumption */}
                      <td className="px-6 py-5">
                        {quota ? (
                          <div className="w-40">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="text-xs font-bold text-[#334155]">
                                {quota.usagePercentage.toFixed(1)}%
                              </span>

                              <span className="text-xs text-[#94A3B8]">
                                {quota.tokensUsed.toLocaleString()}
                              </span>
                            </div>

                            <div className="h-2 overflow-hidden rounded-full bg-[#E2E8F0]">
                              <div
                                className={`h-full rounded-full transition-all ${getQuotaColor(percentage)}`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs text-[#94A3B8]">
                            Unavailable
                          </span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-5">
                        <div className="flex flex-col items-start gap-2">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              quota
                                ? getStatusStyle(status)
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {quota ? status : "Unavailable"}
                          </span>

                          <span
                            className={`text-xs font-medium ${
                              engineer.active
                                ? "text-green-600"
                                : "text-gray-400"
                            }`}
                          >
                            {engineer.active ? "● Active" : "● Inactive"}
                          </span>
                        </div>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-5">
                        <button
                          type="button"
                          aria-label={`Actions for ${engineer.fullName}`}
                          title="Actions"
                          className="rounded-lg p-2 text-[#94A3B8] transition hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                        >
                          <MoreHorizontal size={20} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {!loading && !error && filteredEngineers.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
            <p className="text-xs font-medium text-[#64748B]">
              Showing {filteredEngineers.length} of {totalEngineers} engineers
            </p>
          </div>
        )}

      </section>
    </div>
  );
}
