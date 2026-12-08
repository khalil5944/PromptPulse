
import { useEffect, useMemo, useState } from "react";
import {
  Cpu,
  Search,
  CheckCircle2,
  Building2,
  RefreshCw,
  MoreHorizontal,
  AlertCircle,
} from "lucide-react";

import api from "../services/api";
import type { AIModel } from "../types";

export default function Models() {
  const [models, setModels] = useState<AIModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  async function loadModels() {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get<AIModel[]>("/models");
      setModels(response.data);
    } catch (err) {
      console.error("Models loading error:", err);
      setError("Unable to load AI models. Please check your backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadModels();
  }, []);

  const filteredModels = useMemo(() => {
    const query = search.toLowerCase().trim();

    return models.filter(
      (model) =>
        model.modelName.toLowerCase().includes(query) ||
        model.provider.toLowerCase().includes(query)
    );
  }, [models, search]);

  const activeModels = models.filter((model) => model.active).length;

  const providers = new Set(
    models.map((model) => model.provider)
  ).size;

  return (
    <div className="space-y-8">

      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-[#14213D]">
            AI Models
          </h1>

          <p className="mt-2 text-sm font-medium text-[#64748B]">
            Manage and monitor your AI models and providers.
          </p>
        </div>

        <button
          type="button"
          onClick={loadModels}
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

        {/* Total models */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Total Models
            </p>

            <div className="rounded-xl bg-[#EFF6FF] p-2.5 text-[#2563EB]">
              <Cpu size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#14213D]">
            {loading ? "—" : models.length}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#94A3B8]">
            Registered AI models
          </p>
        </div>

        {/* Active models */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Active Models
            </p>

            <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
              <CheckCircle2 size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#14213D]">
            {loading ? "—" : activeModels}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#94A3B8]">
            Currently available
          </p>
        </div>

        {/* Providers */}
        <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-[#64748B]">
              Providers
            </p>

            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <Building2 size={20} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold text-[#14213D]">
            {loading ? "—" : providers}
          </h2>

          <p className="mt-2 text-xs font-medium text-[#94A3B8]">
            Integrated providers
          </p>
        </div>
      </section>

      {/* Models table */}
      <section className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">

        {/* Table header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#14213D]">
              Model Registry
            </h3>

            <p className="mt-1 text-sm text-[#94A3B8]">
              Overview of your registered AI models
            </p>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 focus-within:border-[#93C5FD] focus-within:ring-2 focus-within:ring-blue-100">
            <Search size={17} className="text-[#94A3B8]" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search models..."
              className="w-full bg-transparent text-sm text-[#334155] outline-none placeholder:text-[#94A3B8] sm:w-48"
            />
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex h-48 items-center justify-center gap-3 text-sm font-medium text-[#64748B]">
            <RefreshCw size={18} className="animate-spin text-[#2563EB]" />
            Loading AI models...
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
        {!loading && !error && filteredModels.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
            <Cpu size={30} className="text-[#CBD5E1]" />

            <p className="font-semibold text-[#334155]">
              No models found
            </p>

            <p className="text-sm text-[#94A3B8]">
              Try another model name or provider.
            </p>
          </div>
        )}

        {/* Table */}
        {!loading && !error && filteredModels.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-[#F8FAFC]">
                <tr className="text-xs font-bold uppercase tracking-wider text-[#64748B]">
                  <th className="px-6 py-4">Model</th>
                  <th className="px-6 py-4">Provider</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Model ID</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E2E8F0]">
                {filteredModels.map((model) => (
                  <tr
                    key={model.id}
                    className="transition-colors hover:bg-[#F8FAFC]"
                  >
                    {/* Model */}
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                          <Cpu size={20} />
                        </div>

                        <div>
                          <p className="text-sm font-bold text-[#14213D]">
                            {model.modelName}
                          </p>

                          <p className="mt-1 text-xs text-[#94A3B8]">
                            AI Language Model
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Provider */}
                    <td className="px-6 py-5">
                      <span className="rounded-lg bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]">
                        {model.provider}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                          model.active
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            model.active ? "bg-green-500" : "bg-gray-400"
                          }`}
                        />
                        {model.active ? "Active" : "Inactive"}
                      </span>
                    </td>

                    {/* ID */}
                    <td className="px-6 py-5">
                      <span className="text-sm font-medium text-[#64748B]">
                        #{model.id}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-6 py-5">
                      <button
                        type="button"
                        aria-label={`Actions for ${model.modelName}`}
                        title="Actions"
                        className="rounded-lg p-2 text-[#94A3B8] transition hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                      >
                        <MoreHorizontal size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {!loading && !error && filteredModels.length > 0 && (
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
            <p className="text-xs font-medium text-[#64748B]">
              Showing {filteredModels.length} of {models.length} models
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
