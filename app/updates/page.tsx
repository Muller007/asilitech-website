import Link from "next/link";
import Image from "next/image";
import { listPublishedContent } from "@/lib/content";

import { pageMetadata } from '@/lib/metadata'

export const revalidate = 60
export const metadata = pageMetadata("/updates", "Updates", "Published news, research notes and progress from Asili Tech.", "/logo.png", "website")


export default async function UpdatesPage() {
  const { items, status } = await listPublishedContent();

  return (
    <div>
      <section className="bg-asili-dark py-16 text-white md:py-20">
        <div className="section-container max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-asili-gold">
            ASILI TECH · LATEST
          </p>
          <h1 className="mb-4 text-white">Updates and publications</h1>
          <p className="text-lg text-gray-100">
            Public notes, announcements, research updates and milestones shared by Asili Tech.
          </p>
        </div>
      </section>

      <section className="section-container pt-12 pb-8">
        <div className="overflow-hidden rounded-[2rem] bg-[#10251f] text-white shadow-xl">
          <div className="grid md:grid-cols-[0.9fr_1.1fr]">
            <div className="relative min-h-[260px] md:min-h-[380px]">
              <Image src="/research/shopkeeper-financial-literacy.svg" alt="Illustration of a shop owner reviewing business sales and expenses" fill priority sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-7 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e2bd70]">Featured research · Note 003</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white md:text-4xl">Financial literacy and the decisions behind a small business.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">New research from Gamalakhe Township examines how financial knowledge is associated with budgeting, financing and investment decisions among spaza shop owners. We explain what the evidence supports—and where its limits matter.</p>
              <Link href="/research/003-financial-literacy-and-spaza-shops" className="mt-6 inline-flex w-fit items-center rounded-full bg-[#e2bd70] px-5 py-3 text-sm font-bold text-[#142820] transition hover:bg-white">Explore Research Note 003 →</Link>
            </div>
          </div>
        </div>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-48">
              <Image src="/research/shopkeeper-financial-literacy.svg" alt="Small-business owner reviewing financial records" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">AMKA · Financial clarity</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-950">Make business numbers easier to understand.</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Research explores how people can move from recording money to understanding sales, costs, cash flow and decisions.</p>
              <Link href="/amka" className="mt-4 inline-flex text-sm font-semibold text-emerald-700 hover:underline">Explore AMKA →</Link>
            </div>
          </article>
          <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="relative h-48">
              <Image src="/research/skilled-worker-trust.svg" alt="Skilled tradesperson with tools and a verified work record" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">SkillVault · Skills and trust</p>
              <h3 className="mt-2 text-xl font-semibold text-slate-950">Make practical skills easier to recognise.</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">A separate research direction investigates how workers demonstrate experience, completed work and reliability. Note 003 does not claim to validate this product.</p>
              <Link href="/skillvault" className="mt-4 inline-flex text-sm font-semibold text-blue-700 hover:underline">Explore SkillVault →</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section-container py-8">
        {items.length === 0 ? (
          <div className="card">
            <h2 className="mb-3">{status === "available" ? "No updates published yet" : "Live updates are temporarily unavailable"}</h2>
            <p className="text-gray-600">
              {status === "available" ? "New public updates will appear here when they have been reviewed and published." : "Browse our research notes, product information and progress while the publishing service reconnects."}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {items.map((item) => (
              <article className="card" key={item.id}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-asili-green">
                  {item.content_type.replace(/_/g, " ")}
                  {item.published_at && (
                    <> · {new Date(item.published_at).toLocaleDateString("en-ZA", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}</>
                  )}
                </p>
                <h2 className="mb-3 text-2xl">{item.title}</h2>
                {item.summary && <p className="mb-5 text-gray-600">{item.summary}</p>}
                <Link
                  href={`/updates/${encodeURIComponent(item.slug)}`}
                  className="font-semibold text-asili-green hover:text-asili-gold"
                >
                  Read update →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
