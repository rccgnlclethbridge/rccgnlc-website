"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { churchInfo, sermonsList, SermonItem } from "@/data/churchData";

function formatLethbridgeTime(iso?: string): string | null {
  if (!iso) return null;
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return null;
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Edmonton",
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(date);
  } catch {
    return null;
  }
}

export default function LatestSermonsSection({
  dark = false,
}: {
  dark?: boolean;
}) {
  const [upcomingSermons, setUpcomingSermons] = useState<SermonItem[]>([]);
  const [previousSermons, setPreviousSermons] = useState<SermonItem[]>(
    sermonsList.slice(0, 3)
  );
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetch("/api/sermons")
      .then((res) => res.json())
      .then((data) => {
        if (!isMounted) return;
        if (Array.isArray(data?.upcoming)) {
          setUpcomingSermons(data.upcoming);
        }
        if (Array.isArray(data?.previous) && data.previous.length > 0) {
          setPreviousSermons(data.previous.slice(0, 3));
        } else if (Array.isArray(data?.sermons) && data.sermons.length > 0) {
          setPreviousSermons(data.sermons.slice(0, 3));
        }
        setIsLiveSynced(
          data?.source === "youtube-rss" || data?.source === "youtube-live-rss"
        );
      })
      .catch(() => {
        // Fallback to static sermonsList already in state
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const upcomingSermon = upcomingSermons[0];
  const latestPrevious = previousSermons[0] || sermonsList[0];
  const morePrevious = previousSermons.slice(1, 3);

  const isUpcomingPlaying =
    Boolean(upcomingSermon) && activeVideoId === upcomingSermon?.id;
  const isPreviousPlaying = activeVideoId === latestPrevious?.id;
  const scheduledLabel = formatLethbridgeTime(
    upcomingSermon?.scheduledStartTime
  );
  const isLiveNow = upcomingSermon?.status === "live";

  return (
    <div className="w-full">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <div
            className={`inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.2em] mb-2 ${
              dark ? "text-[#5CE676]" : "text-[#4F7942]"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full animate-pulse ${
                dark ? "bg-[#5CE676]" : "bg-[#4F7942]"
              }`}
            />
            <span>
              {isLiveSynced
                ? "LIVE YOUTUBE CHANNEL FEED"
                : "LIVE & ON-DEMAND · YOUTUBE"}
            </span>
          </div>
          <h2
            className={`font-montserrat text-[28px] sm:text-[34px] md:text-[40px] font-extrabold uppercase tracking-tight leading-none ${
              dark ? "text-white" : "text-[#141814]"
            }`}
          >
            Upcoming &amp; Previous Sermons
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/sermons"
            className={`inline-flex items-center gap-2 text-[13.5px] font-bold uppercase tracking-wider transition-colors ${
              dark
                ? "text-[#5CE676] hover:text-white"
                : "text-[#4F7942] hover:text-[#38592e]"
            }`}
          >
            <span>Full Sermon Archive</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* ===================================================================
          2-COLUMN SPOTLIGHT: UPCOMING ON YOUTUBE vs. WATCH PREVIOUS SERMON
          =================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* LEFT CARD: Upcoming / Live on YouTube */}
        <div
          className={`bg-[#141814] text-white rounded-3xl overflow-hidden border flex flex-col ${
            dark
              ? "border-[#5CE676]/40 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
              : "border-[#4F7942]/35 shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
          }`}
        >
          <div className="relative aspect-video w-full bg-black overflow-hidden">
            {upcomingSermon ? (
              isUpcomingPlaying ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${upcomingSermon.id}?autoplay=1`}
                  title={upcomingSermon.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveVideoId(upcomingSermon.id)}
                  className="group relative w-full h-full block cursor-pointer focus:outline-none text-left"
                  aria-label={`Preview ${upcomingSermon.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${upcomingSermon.id}/hqdefault.jpg`}
                    alt={upcomingSermon.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <span
                    className={`absolute top-4 left-4 text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md inline-flex items-center gap-1.5 ${
                      isLiveNow
                        ? "bg-red-600 text-white"
                        : "bg-[#5CE676] text-[#0A0A0A]"
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isLiveNow
                          ? "bg-white animate-pulse"
                          : "bg-[#0A0A0A]/80"
                      }`}
                    />
                    {isLiveNow ? "LIVE NOW" : "UPCOMING ON YOUTUBE"}
                  </span>
                  {scheduledLabel && (
                    <span className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md border border-white/15 text-white text-[12px] font-semibold px-3 py-1.5 rounded-full">
                      {scheduledLabel}
                    </span>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/95 group-hover:bg-[#5CE676] text-[#0A0A0A] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
                      <svg
                        className="w-6 h-6 fill-current ml-1"
                        viewBox="0 0 384 512"
                      >
                        <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                      </svg>
                    </div>
                  </div>
                </button>
              )
            ) : (
              <div className="relative w-full h-full">
                <img
                  src="/images/hero-mission.jpg"
                  alt="Join RCCG New Life Chapel live on YouTube"
                  className="w-full h-full object-cover object-[center_25%] opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
                <span className="absolute top-4 left-4 bg-[#5CE676] text-[#0A0A0A] text-[11px] font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md">
                  NEXT LIVESTREAM
                </span>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
            {upcomingSermon ? (
              <>
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5CE676]">
                    {isLiveNow ? "Streaming Right Now" : "Next Scheduled Stream"}
                  </div>
                  <h3 className="font-montserrat text-[20px] sm:text-[23px] font-bold text-white leading-snug line-clamp-2">
                    {upcomingSermon.title}
                  </h3>
                  <p className="text-[14px] text-white/75 leading-relaxed line-clamp-2">
                    {upcomingSermon.subtitle ||
                      "Set a reminder on YouTube so you don't miss this upcoming service."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {isLiveNow ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(upcomingSermon.id)}
                        className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white text-[12.5px] font-extrabold uppercase tracking-wider px-5 py-3 rounded-full transition-all cursor-pointer shadow-md"
                      >
                        <span>
                          {isUpcomingPlaying ? "Playing Live" : "▶ Watch Live Here"}
                        </span>
                      </button>
                      <a
                        href={upcomingSermon.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[12.5px] font-bold uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                      >
                        <span>Open on YouTube ↗</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href={upcomingSermon.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#5CE676] hover:bg-white text-[#0A0A0A] text-[12.5px] font-extrabold uppercase tracking-wider px-5 py-3 rounded-full transition-all shadow-md"
                      >
                        <span>Set Reminder on YouTube ↗</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(upcomingSermon.id)}
                        className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[12.5px] font-bold uppercase tracking-wider px-5 py-3 rounded-full transition-all cursor-pointer"
                      >
                        <span>
                          {isUpcomingPlaying ? "Playing Preview" : "▶ Preview Stream"}
                        </span>
                      </button>
                    </>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#5CE676]">
                    Live Worship &amp; Bible Study
                  </div>
                  <h3 className="font-montserrat text-[20px] sm:text-[23px] font-bold text-white leading-snug">
                    Join Our Next Service Live
                  </h3>
                  <p className="text-[14px] text-white/75 leading-relaxed">
                    Sundays at 9:30 AM MT · Wednesdays at 7:00 PM MT
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={churchInfo.socials.youtubeLive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#5CE676] hover:bg-white text-[#0A0A0A] text-[12.5px] font-extrabold uppercase tracking-wider px-5 py-3 rounded-full transition-all shadow-md"
                  >
                    <span>YouTube Live Channel ↗</span>
                  </a>
                  <a
                    href={churchInfo.socials.youtubeChannel}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[12.5px] font-bold uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                  >
                    <span>Subscribe for Alerts ↗</span>
                  </a>
                </div>
              </>
            )}
          </div>
        </div>

        {/* RIGHT CARD: Watch Previous Sermon */}
        {latestPrevious && (
          <div
            className={`bg-[#141814] text-white rounded-3xl overflow-hidden border flex flex-col ${
              dark
                ? "border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                : "border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
            }`}
          >
            <div className="relative aspect-video w-full bg-black overflow-hidden">
              {isPreviousPlaying ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${latestPrevious.id}?autoplay=1`}
                  title={latestPrevious.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveVideoId(latestPrevious.id)}
                  className="group relative w-full h-full block cursor-pointer focus:outline-none text-left"
                  aria-label={`Play ${latestPrevious.title}`}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${latestPrevious.id}/hqdefault.jpg`}
                    alt={latestPrevious.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <span className="absolute top-4 left-4 bg-white/15 backdrop-blur-md text-white border border-white/20 text-[11px] font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md">
                    PREVIOUS SERMON
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/95 group-hover:bg-[#4F7942] text-[#141814] group-hover:text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-300">
                      <svg
                        className="w-6 h-6 fill-current ml-1"
                        viewBox="0 0 384 512"
                      >
                        <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                      </svg>
                    </div>
                  </div>
                </button>
              )}
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8ce078]">
                  Watch On-Demand
                </div>
                <h3 className="font-montserrat text-[20px] sm:text-[23px] font-bold text-white leading-snug line-clamp-2">
                  {latestPrevious.title}
                </h3>
                <p className="text-[14px] text-white/75 leading-relaxed line-clamp-2">
                  {latestPrevious.subtitle ||
                    "Catch up on our latest worship experience and biblical teaching from Lethbridge."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveVideoId(latestPrevious.id)}
                  className="inline-flex items-center gap-2 bg-[#4F7942] hover:bg-[#3d6032] text-white text-[12.5px] font-extrabold uppercase tracking-wider px-5 py-3 rounded-full transition-all cursor-pointer shadow-md"
                >
                  <span>
                    {isPreviousPlaying ? "Playing Now" : "▶ Watch Sermon"}
                  </span>
                </button>

                <a
                  href={latestPrevious.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[12.5px] font-bold uppercase tracking-wider px-5 py-3 rounded-full transition-all"
                >
                  <span>Watch on YouTube ↗</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ===================================================================
          MORE PREVIOUS SERMONS ROW (2-Column Modern Cards)
          =================================================================== */}
      {morePrevious.length > 0 && (
        <div className="space-y-4">
          <h3
            className={`font-montserrat text-[13px] font-bold uppercase tracking-[0.2em] ${
              dark ? "text-white/60" : "text-gray-500"
            }`}
          >
            More Previous Sermons
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {morePrevious.map((sermon) => {
              const isPlaying = activeVideoId === sermon.id;
              return (
                <div
                  key={sermon.id}
                  className={`group rounded-2xl overflow-hidden border transition-all duration-300 flex flex-col sm:flex-row items-stretch ${
                    dark
                      ? "bg-white/[0.06] border-white/10 text-white hover:border-[#5CE676]/40"
                      : "bg-white border-gray-200/80 shadow-xs hover:shadow-xl"
                  }`}
                >
                  {/* Thumbnail / Player */}
                  <div className="sm:w-[46%] relative aspect-video sm:aspect-auto bg-black shrink-0 overflow-hidden">
                    {isPlaying ? (
                      <iframe
                        className="w-full h-full min-h-[180px]"
                        src={`https://www.youtube.com/embed/${sermon.id}?autoplay=1`}
                        title={sermon.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(sermon.id)}
                        className="relative w-full h-full min-h-[180px] block cursor-pointer focus:outline-none"
                        aria-label={`Play ${sermon.title}`}
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${sermon.id}/hqdefault.jpg`}
                          alt={sermon.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90"
                        />
                        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/15 transition-colors" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-12 h-12 rounded-full bg-white/95 group-hover:bg-[#4F7942] text-[#141814] group-hover:text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                            <svg
                              className="w-4 h-4 fill-current ml-0.5"
                              viewBox="0 0 384 512"
                            >
                              <path d="M73 39c-14.8-9.1-33.4-9.4-48.5-.9S0 62.6 0 80V432c0 17.4 9.4 33.4 24.5 41.9s33.7 8.1 48.5-.9L361 297c14.3-8.7 23-24.2 23-41s-8.7-32.2-23-41L73 39z" />
                            </svg>
                          </div>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Details */}
                  <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
                    <div className="space-y-1.5">
                      <span
                        className={`text-[11px] font-bold uppercase tracking-widest ${
                          dark ? "text-[#5CE676]" : "text-[#4F7942]"
                        }`}
                      >
                        Previous Service
                      </span>
                      <h4
                        className={`font-montserrat text-[16px] font-bold leading-snug line-clamp-2 ${
                          dark ? "text-white" : "text-[#141814]"
                        }`}
                      >
                        {sermon.title}
                      </h4>
                      <p
                        className={`text-[13px] line-clamp-1 ${
                          dark ? "text-white/65" : "text-gray-500"
                        }`}
                      >
                        {sermon.subtitle}
                      </p>
                    </div>

                    <div
                      className={`pt-4 mt-3 border-t flex items-center justify-between text-[12.5px] ${
                        dark ? "border-white/10" : "border-gray-100"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveVideoId(sermon.id)}
                        className={`font-bold uppercase tracking-wider hover:underline cursor-pointer ${
                          dark ? "text-[#5CE676]" : "text-[#4F7942]"
                        }`}
                      >
                        {isPlaying ? "Playing Now" : "▶ Watch Here"}
                      </button>
                      <a
                        href={sermon.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`font-medium transition-colors ${
                          dark
                            ? "text-white/60 hover:text-white"
                            : "text-gray-400 hover:text-[#141814]"
                        }`}
                      >
                        YouTube ↗
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
