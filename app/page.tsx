"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Atom,
  Code2,
  GitBranch,
  Languages,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState } from "react";
import { type Locale, site } from "@/data/site";

const iconMap = {
  atom: Atom,
  code: Code2,
  github: GitBranch,
  sparkle: Sparkles,
} satisfies Record<string, LucideIcon>;

const cardLayouts = [
  "md:col-span-5 lg:col-span-4",
  "md:col-span-7 lg:col-span-5",
  "md:col-span-7 lg:col-span-5",
  "md:col-span-5 lg:col-span-4",
];

const rawBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("zh");
  const copy = site.locales[locale];
  const project = site.projects[0];
  const avatarSrc = `${basePath}${site.avatar.src}`;
  const enabledSocials = useMemo(
    () => site.socials.filter((social) => social.enabled),
    [],
  );

  return (
    <main className="ambient-bg relative min-h-screen overflow-hidden">
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between gap-4">
          <a
            href={site.links.github.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-sm font-medium text-zinc-300"
          >
            <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-50 shadow-[0_0_36px_rgba(125,211,252,0.14)]">
              {site.brand.name.slice(0, 1)}
            </span>
            <span className="hidden sm:inline">{copy.nav.signal}</span>
          </a>

          <div className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.05] p-1 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <Languages className="ml-2 size-4 text-zinc-400" aria-hidden />
            {(Object.keys(site.locales) as Locale[]).map((item) => {
              const isActive = item === locale;

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLocale(item)}
                  aria-pressed={isActive}
                  className={`h-8 rounded-md px-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-zinc-50 text-zinc-950"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {site.locales[item].languageLabel}
                </button>
              );
            })}
          </div>
        </header>

        <section className="grid flex-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-16 lg:py-24">
          <div className="max-w-3xl">
            <p className="mb-6 text-sm font-medium uppercase text-teal-200/70">
              {copy.hero.eyebrow}
            </p>
            <h1 className="text-7xl font-semibold leading-[0.78] text-zinc-50 sm:text-8xl md:text-9xl lg:text-[10rem] xl:text-[12rem]">
              {copy.hero.headline}
            </h1>
            <div className="mt-8 max-w-2xl">
              <p className="text-xl font-medium text-zinc-100 sm:text-2xl">
                {copy.hero.role}
              </p>
              <p className="mt-5 max-w-xl text-balance text-lg leading-8 text-zinc-400">
                {copy.hero.summary}
              </p>
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href={site.links.github.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-zinc-50 px-5 text-sm font-semibold text-zinc-950 transition hover:bg-white"
              >
                <GitBranch className="size-4" aria-hidden />
                {copy.hero.primaryAction}
              </a>
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-5 text-sm font-semibold text-zinc-100 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.08]"
              >
                {copy.hero.secondaryAction}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>

            <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
              {copy.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="border-l border-white/10 pl-3"
                >
                  <dt className="text-[0.7rem] font-medium uppercase text-zinc-500">
                    {metric.label}
                  </dt>
                  <dd className="mt-2 text-base font-semibold text-zinc-100 sm:text-lg">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <aside className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.05] p-3 shadow-2xl shadow-black/40 backdrop-blur-xl">
              <Image
                src={avatarSrc}
                alt={site.avatar.alt[locale]}
                width={1024}
                height={1024}
                priority
                className="aspect-square rounded-md object-cover"
              />
            </div>
          </aside>
        </section>

        <section className="grid gap-4 pb-14 md:grid-cols-12">
          {copy.cards.map((card, index) => {
            const Icon = iconMap[card.icon];

            return (
              <article
                key={card.id}
                className={`group min-h-56 rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl transition hover:border-white/20 hover:bg-white/[0.065] ${
                  cardLayouts[index] ?? "md:col-span-6"
                }`}
              >
                <div className="mb-9 flex items-center justify-between gap-4">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg border border-white/10 bg-black/20 text-teal-100">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-xs font-medium uppercase text-zinc-500">
                    {card.label}
                  </span>
                </div>
                <h2 className="text-2xl font-semibold text-zinc-50">
                  {card.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-zinc-400">
                  {card.body}
                </p>

                {card.id === "project" ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-teal-100"
                  >
                    {project.repo}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ) : null}

                {card.id === "follow" ? (
                  <div className="mt-7 flex flex-wrap gap-2">
                    <a
                      href={site.links.github.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-zinc-50 px-3 text-sm font-semibold text-zinc-950"
                    >
                      <GitBranch className="size-4" aria-hidden />
                      {site.links.github.label}
                    </a>
                    {enabledSocials.map((social) => (
                      <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-10 items-center rounded-lg border border-white/10 bg-white/[0.04] px-3 text-sm font-semibold text-zinc-200"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            );
          })}
        </section>

        <footer className="flex flex-col justify-between gap-3 border-t border-white/10 py-6 text-sm text-zinc-500 sm:flex-row">
          <p>{copy.footer}</p>
          <a
            href={site.links.github.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 font-medium text-zinc-300"
          >
            {site.links.github.display}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </footer>
      </div>
    </main>
  );
}
