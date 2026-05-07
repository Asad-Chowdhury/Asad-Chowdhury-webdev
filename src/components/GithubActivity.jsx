"use client";

import { motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  BookOpen,
  Code2,
  ExternalLink,
  GitFork,
  RefreshCw,
  Star,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { socialLinks } from "@/data/socialLinks";

const GITHUB_USERNAME = "Asad-Chowdhury";
const githubProfile = socialLinks.find((link) => link.label === "GitHub");

async function fetchJson(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  return response.json();
}

function formatDate(value) {
  if (!value) return "No recent update";

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));
}

function formatActivity(event) {
  const repo = event.repo?.name?.replace(`${GITHUB_USERNAME}/`, "") || "repository";
  const action = event.payload?.action;

  if (event.type === "PushEvent") {
    const count = event.payload?.commits?.length || 1;
    return `Pushed ${count} commit${count > 1 ? "s" : ""} to ${repo}`;
  }

  if (event.type === "CreateEvent") {
    return `Created ${event.payload?.ref_type || "item"} in ${repo}`;
  }

  if (event.type === "PullRequestEvent") {
    return `${action || "Updated"} pull request in ${repo}`;
  }

  if (event.type === "IssuesEvent") {
    return `${action || "Updated"} issue in ${repo}`;
  }

  if (event.type === "WatchEvent") {
    return `Starred ${repo}`;
  }

  if (event.type === "ForkEvent") {
    return `Forked ${repo}`;
  }

  return `${event.type.replace("Event", "")} activity in ${repo}`;
}

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
      <Icon className="text-cyan-200" size={21} />
      <p className="mt-4 text-2xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm font-semibold text-slate-300">{label}</p>
      {detail ? <p className="mt-2 text-xs leading-5 text-slate-500">{detail}</p> : null}
    </div>
  );
}

function getEventWeight(event) {
  if (event.type === "PushEvent") {
    return event.payload?.commits?.length || 1;
  }

  return 1;
}

function toDateKey(date) {
  return date.toISOString().slice(0, 10);
}

function buildLastThirtyDays(events) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const activityByDay = events.reduce((acc, event) => {
    const eventDate = new Date(event.created_at);
    eventDate.setHours(0, 0, 0, 0);
    const diffInDays = Math.round((today.getTime() - eventDate.getTime()) / 86400000);

    if (diffInDays < 0 || diffInDays > 29) return acc;

    const key = toDateKey(eventDate);
    acc[key] = (acc[key] || 0) + getEventWeight(event);
    return acc;
  }, {});

  return Array.from({ length: 30 }).map((_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (29 - index));
    const key = toDateKey(date);

    return {
      key,
      date,
      count: activityByDay[key] || 0,
    };
  });
}

function getActivityLevel(count) {
  if (count === 0) return "bg-slate-800/80 border-slate-700/40";
  if (count <= 2) return "bg-emerald-950 border-emerald-900/70";
  if (count <= 4) return "bg-emerald-800 border-emerald-700/70";
  if (count <= 7) return "bg-emerald-600 border-emerald-500/70";
  return "bg-emerald-400 border-emerald-300/70";
}

function GithubHeatmap({ events }) {
  const days = useMemo(() => buildLastThirtyDays(events), [events]);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const monthLabel = new Intl.DateTimeFormat("en", { month: "short" });

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5 sm:p-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
            Last 30 days
          </p>
          <h3 className="mt-2 font-heading text-xl font-semibold text-white">
            {total} public contribution{total === 1 ? "" : "s"} in the last 30 days
          </h3>
        </div>
        <p className="text-sm text-slate-500">Built from public GitHub events</p>
      </div>

      <div className="mt-6 overflow-x-auto">
        <div className="min-w-[640px] rounded-2xl border border-slate-700/50 bg-slate-950 p-5">
          <div className="mb-3 grid grid-cols-[repeat(30,minmax(0,1fr))] gap-1.5">
            {days.map((day, index) => {
              const showLabel =
                index === 0 || day.date.getDate() === 1 || day.date.getDay() === 1;

              return (
                <div key={`${day.key}-label`} className="h-5 text-center text-xs text-slate-400">
                  {showLabel ? monthLabel.format(day.date) : ""}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-[repeat(30,minmax(0,1fr))] gap-1.5">
            {days.map((day) => (
              <div
                key={day.key}
                title={`${formatDate(day.date)}: ${day.count} public contribution${day.count === 1 ? "" : "s"}`}
                className={`aspect-square rounded-[4px] border ${getActivityLevel(day.count)}`}
              />
            ))}
          </div>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
            <p>Public commits, repo events, issues, PRs, stars, and forks are counted.</p>
            <div className="flex items-center gap-2">
              <span>Less</span>
              {[0, 1, 3, 5, 8].map((count) => (
                <span
                  key={count}
                  className={`size-3 rounded-[3px] border ${getActivityLevel(count)}`}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LoadingCard() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-6">
      <div className="flex items-center gap-3 text-slate-300">
        <RefreshCw className="animate-spin text-cyan-200" size={18} />
        Fetching live GitHub profile data...
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-32 rounded-2xl bg-white/[0.04]" />
        ))}
      </div>
      <div className="mt-5 h-56 rounded-2xl bg-white/[0.04]" />
    </div>
  );
}

export default function GithubActivity() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [syncedAt, setSyncedAt] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGitHubData() {
      try {
        setStatus("loading");
        setError("");

        const [userData, repoData, eventData] = await Promise.all([
          fetchJson(`https://api.github.com/users/${GITHUB_USERNAME}`, controller.signal),
          fetchJson(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100`,
            controller.signal,
          ),
          fetchJson(
            `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100`,
            controller.signal,
          ),
        ]);

        setProfile(userData);
        setRepos(repoData);
        setEvents(eventData);
        setSyncedAt(new Date());
        setStatus("ready");
      } catch (requestError) {
        if (requestError.name === "AbortError") return;
        setError(requestError.message);
        setStatus("error");
      }
    }

    loadGitHubData();

    return () => controller.abort();
  }, []);

  const dashboard = useMemo(() => {
    const totalStars = repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const totalForks = repos.reduce((sum, repo) => sum + repo.forks_count, 0);
    const updatedRepos = [...repos].sort(
      (a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime(),
    );
    const languageCounts = repos.reduce((acc, repo) => {
      if (!repo.language) return acc;
      acc[repo.language] = (acc[repo.language] || 0) + 1;
      return acc;
    }, {});
    const topLanguages = Object.entries(languageCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    return {
      totalStars,
      totalForks,
      updatedRepos,
      topLanguages,
      latestUpdate: updatedRepos[0]?.updated_at,
    };
  }, [repos]);

  return (
    <section id="github" className="bg-[#0b1120] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
              Live GitHub dashboard
            </p>
            <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
              Public code activity, pulled from GitHub in real time.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-400 sm:text-lg">
              This section reads my public GitHub profile, repositories, languages,
              stars, forks, and recent events so hiring teams can inspect current
              activity instead of a static screenshot.
            </p>
          </div>

          <a
            href={githubProfile.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 px-5 text-sm font-semibold text-white transition hover:scale-[1.02]"
          >
            Open GitHub
            <ExternalLink size={16} />
          </a>
        </div>

        <div className="mt-10">
          {status === "loading" ? <LoadingCard /> : null}

          {status === "error" ? (
            <div className="rounded-3xl border border-red-400/20 bg-red-400/10 p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-1 shrink-0 text-red-300" size={20} />
                <div>
                  <h3 className="font-heading text-xl font-semibold text-white">
                    GitHub data could not load
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-red-100/80">
                    {error}. Public GitHub API requests can be rate-limited. The
                    profile link still opens directly for review.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {status === "ready" ? (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.45 }}
              className="grid gap-5"
            >
              <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5 sm:p-6">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                      @{profile.login}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                      {profile.name || profile.login}
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-400">
                      {profile.bio || "Public repositories, recent activity, and code profile data."}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                      Last synced
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-200">
                      {syncedAt?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <StatCard
                    icon={BookOpen}
                    label="Public repos"
                    value={profile.public_repos}
                    detail={`Latest update: ${formatDate(dashboard.latestUpdate)}`}
                  />
                  <StatCard
                    icon={Star}
                    label="Total stars"
                    value={dashboard.totalStars}
                    detail="Across public owner repositories"
                  />
                  <StatCard
                    icon={GitFork}
                    label="Total forks"
                    value={dashboard.totalForks}
                    detail="Repository reuse signal"
                  />
                  <StatCard
                    icon={Users}
                    label="Followers"
                    value={profile.followers}
                    detail={`${profile.following} following`}
                  />
                </div>
              </div>

              <GithubHeatmap events={events} />

              <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                        Top languages
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                        What the repos are written in
                      </h3>
                    </div>
                    <Code2 className="text-cyan-200" size={22} />
                  </div>

                  <div className="mt-6 space-y-4">
                    {dashboard.topLanguages.length ? (
                      dashboard.topLanguages.map(([language, count]) => {
                        const percent = Math.max(18, Math.round((count / repos.length) * 100));

                        return (
                          <div key={language}>
                            <div className="mb-2 flex justify-between text-sm">
                              <span className="font-semibold text-slate-200">{language}</span>
                              <span className="text-slate-500">{count} repos</span>
                            </div>
                            <div className="h-2 rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-blue-500"
                                style={{ width: `${percent}%` }}
                              />
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <p className="text-sm text-slate-400">No repository language data available.</p>
                    )}
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                        Recent public activity
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                        Latest visible GitHub events
                      </h3>
                    </div>
                    <Activity className="text-cyan-200" size={22} />
                  </div>

                  <div className="mt-6 grid gap-3">
                    {events.slice(0, 5).map((event) => (
                      <div
                        key={event.id}
                        className="rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                      >
                        <p className="text-sm font-semibold text-slate-100">
                          {formatActivity(event)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(event.created_at)}
                        </p>
                      </div>
                    ))}
                    {!events.length ? (
                      <p className="text-sm text-slate-400">
                        No recent public events returned by GitHub.
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-slate-500">
                      Recently updated repositories
                    </p>
                    <h3 className="mt-2 font-heading text-xl font-semibold text-white">
                      Repos worth reviewing first
                    </h3>
                  </div>
                  <RefreshCw className="text-cyan-200" size={22} />
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {dashboard.updatedRepos.slice(0, 3).map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-cyan-300/35 hover:bg-white/[0.055]"
                    >
                      <p className="font-heading text-base font-semibold text-white">
                        {repo.name}
                      </p>
                      <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-slate-400">
                        {repo.description || "No description provided."}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-500">
                        {repo.language ? (
                          <span className="rounded-full border border-white/10 px-2.5 py-1">
                            {repo.language}
                          </span>
                        ) : null}
                        <span className="rounded-full border border-white/10 px-2.5 py-1">
                          {formatDate(repo.updated_at)}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
