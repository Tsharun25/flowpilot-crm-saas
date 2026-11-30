import type { Metadata } from "next";
import Link from "next/link";
import { BriefcaseBusiness, CheckSquare, DollarSign, Users } from "lucide-react";

import { prisma } from "@/lib/prisma";
import { getCurrentUserWithWorkspace } from "@/lib/current-user";
import AnalyticsChart from "./analytics-chart";
import { formatMoney, getWorkspaceCrmMetrics } from "@/lib/analytics";

export const metadata: Metadata = {
  title: "Workspace overview",
  description: "Review workspace projects, active tasks, clients, and CRM totals.",
};

export default async function DashboardPage() {
  const { workspace } = await getCurrentUserWithWorkspace();

  const [totalProjects, activeTasks, totalClients, crmMetrics, recentProjects] =
    await Promise.all([
      prisma.project.count({ where: { workspaceId: workspace.id } }),

      prisma.task.count({
        where: {
          project: { workspaceId: workspace.id },
          status: { not: "DONE" },
        },
      }),

      prisma.client.count({ where: { workspaceId: workspace.id } }),

      getWorkspaceCrmMetrics(workspace.id),

      prisma.project.findMany({
        where: { workspaceId: workspace.id },
        include: { tasks: true },
        orderBy: { createdAt: "desc" },
        take: 4,
      }),
    ]);

  const stats = [
    {
      label: "Projects",
      value: totalProjects,
      note: "Workspace projects",
      icon: BriefcaseBusiness,
    },
    {
      label: "Active Tasks",
      value: activeTasks,
      note: "Not completed",
      icon: CheckSquare,
    },
    {
      label: "Clients",
      value: totalClients,
      note: "CRM contacts",
      icon: Users,
    },
    {
      label: "Open Pipeline",
      value: formatMoney(crmMetrics.openPipeline),
      note: "Lead + Contacted",
      icon: DollarSign,
    },
  ];

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>

          <h1 className="text-2xl font-black tracking-tight text-slate-950 sm:text-3xl lg:text-4xl">
            Workspace overview
          </h1>
          <p className="mt-3 max-w-2xl text-slate-500">
            Keep client opportunities, project delivery, tasks, and deal value in one workspace.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard/projects"
            className="flow-button flow-button-outline"
          >
            View projects
          </Link>

          <Link
            href="/dashboard/clients"
            className="flow-button"
          >
            View clients
          </Link>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-600">{stat.label}</p>
                <Icon size={19} className="text-teal-700" />
              </div>
              <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-slate-950">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {stat.note}
              </p>
            </div>
          );
        })}
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-violet-800">
                Analytics
              </p>
              <h3 className="mt-1 text-2xl font-black text-slate-950">
                Won Deal Value · {crmMetrics.year}
              </h3>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">
              {crmMetrics.growth === null ? "No prior-period baseline" : `${crmMetrics.growth >= 0 ? "+" : ""}${crmMetrics.growth.toFixed(1)}% MoM`}
            </span>
          </div>

          {crmMetrics.hasWonData ? <AnalyticsChart data={crmMetrics.monthlyWon} currency={crmMetrics.currency} /> : <div className="grid h-80 place-items-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center"><div><p className="font-black text-slate-950">No won deals in {crmMetrics.year}</p><p className="mt-2 text-sm text-slate-500">The chart will update when a deal is marked Won.</p></div></div>}
        </div>

        <div className="rounded-2xl bg-[#123e39] p-6 text-white shadow-sm">
          <p className="text-sm font-black text-teal-100">Sales pipeline</p>
          <h3 className="mt-4 break-words text-2xl font-black sm:text-3xl">
            {formatMoney(crmMetrics.openPipeline)}
          </h3>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Open pipeline includes Lead and Contacted opportunities only.
          </p>

          <dl className="mt-6 grid gap-3 border-t border-white/20 pt-4 text-sm">
            <div className="flex justify-between"><dt>Clients</dt><dd>{totalClients}</dd></div>
            <div className="flex justify-between"><dt>Active tasks</dt><dd>{activeTasks}</dd></div>
          </dl>
          <Link
            href="/dashboard/clients"
            className="mt-8 inline-flex rounded-2xl bg-white px-5 py-3 text-sm font-black text-slate-950"
          >
            Open client pipeline
          </Link>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-2xl font-black text-slate-950">
            Recent Projects
          </h3>
          <Link href="/dashboard/projects" className="text-sm font-black text-violet-800">
            View all
          </Link>
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
            <p className="text-lg font-black text-slate-950">No projects yet</p>
            <p className="mt-2 text-sm text-slate-500">
              Create your first project to make this dashboard come alive.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {recentProjects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:border-violet-300 hover:bg-white hover:shadow-sm"
              >
                <p className="break-words font-black text-slate-950">{project.name}</p>
                <p className="mt-2 text-sm text-slate-500">
                  {project.tasks.length} {project.tasks.length === 1 ? "task" : "tasks"} • {project.status}
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
