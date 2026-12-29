"use client";

import React, { useEffect, useState } from "react";
import PageHero from "@/components/PageHero";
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

export default function SermonsPage() {
  const [upcomingSermons, setUpcomingSermons] = useState<SermonItem[]>([]);
  const [previousSermons, setPreviousSermons] =
    useState<SermonItem[]>(sermonsList);
  const [activeTab, setActiveTab] = useState<"previous" | "upcoming">(
    "previous"
  );
  const [visibleCount, setVisibleCount] = useState(9);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    fetch("/api/sermons")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.upcoming)) {
          setUpcomingSermons(data.upcoming);
        }
        if (Array.isArray(data?.previous) && data.previous.length > 0) {
          setPreviousSermons(data.previous);
        } else if (Array.isArray(data?.sermons) && data.sermons.length > 0) {
          setPreviousSermons(data.sermons);
        }
        if (data?.source === "youtube-live-rss") {
          setIsLiveSynced(true);
        }
      })
      .catch(() => {
        // Fallback already loaded
      });
  }, []);

  const featuredUpcoming = upcomingSermons[0];
  const visibleSermons = previousSermons.slice(0, visibleCount);
  const hasMore = visibleCount < previousSermons.length;
  const allLoaded = [...upcomingSermons, ...previousSermons];

  return (
    <div className="w-full">
      <PageHero
        title="Latest Messages"
        backgroundImage="/images/hero-sermons.jpg"
        overlayOpacity={0.81}
        backgroundPosition="top center"
      />

      <section className="w-full py-12 md:py-16 bg-white">
        <div className="max-w-[1140px] mx-auto px-5">
          {/* Intro Row */}
          <div className="max-w-[850px] space-y-4 mb-10">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-[25px] font-bold text-[#4F7942]">
                Catch upcoming streams &amp; past messages.
              </h2>
              {isLiveSynced && (
                <span className="inline-flex items-center gap-1.5 text-[12px] font-medium bg-[#E9FCE3] text-[#3a5c30] px-2.5 py-0.5 rounded-full border border-[#4F7942]/20">
                  <span className="w-2 h-2 rounded-full bg-[#4F7942] animate-pulse" />
                  Synced with YouTube
                </span>
              )}
            </div>
            <p className="text-[15px] text-black leading-[1.7]">
              Set a reminder for our upcoming YouTube livestream or catch up on
              any previous sermon below. Whether you’re out of town, unable to
              make it on-location, or sharing a message with a friend, it’s all
              available here.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={churchInfo.socials.youtubeLive}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#4F7942] hover:bg-[#3e6133] text-white text-[15px] font-medium px-6 py-3 rounded-[4px] transition-colors"
              >
                YouTube Live Channel ↗
              </a>
              <a
                href={churchInfo.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-gray-100 hover:bg-gray-200 text-[#1d1d23] text-[15px] font-medium px-6 py-3 rounded-[4px] transition-colors"
              >
                Watch more on YouTube
              </a>
            </div>
          </div>

          {/* Featured Upcoming on YouTube Spotlight Card */}
          {featuredUpcoming && activeTab === "previous" && (
            <div className="mb-10 bg-[#141814] text-white rounded-2xl overflow-hidden border border-[#5CE676]/40 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-5 relative aspect-video w-full bg-black overflow-hidden">
                  <img
                    src={`https://i.ytimg.com/vi/${featuredUpcoming.id}/hqdefault.jpg`}
                    alt={featuredUpcoming.title}
                    className="w-full h-full object-cover opacity-90"
                  />
                  <span
                    className={`absolute top-3 left-3 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                      featuredUpcoming.status === "live"
                        ? "bg-red-600 text-white"
                        : "bg-[#5CE676] text-[#0A0A0A]"
                    }`}
                  >
                    {featuredUpcoming.status === "live"
                      ? "● LIVE NOW"
                      : "UPCOMING ON YOUTUBE"}
                  </span>
                </div>
                <div className="md:col-span-7 p-6 sm:p-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold text-[#5CE676]">
                    <span>
                      {featuredUpcoming.status === "live"
                        ? "Streaming Now"
                        : "Scheduled Livestream"}
                    </span>
                    {formatLethbridgeTime(
                      featuredUpcoming.scheduledStartTime
                    ) && (
                      <span className="text-white/80">
                        •{" "}
                        {formatLethbridgeTime(
                          featuredUpcoming.scheduledStartTime
                        )}
                      </span>
                    )}
                  </div>
                  <h3 className="font-montserrat text-[20px] sm:text-[22px] font-bold leading-snug">
                    {featuredUpcoming.title}
                  </h3>
                  <p className="text-[14px] text-white/75 line-clamp-2">
                    {featuredUpcoming.subtitle}
                  </p>
                  <div className="pt-1 flex flex-wrap gap-3">
                    {featuredUpcoming.status === "live" ? (
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideoId(featuredUpcoming.id);
                          window.scrollTo({ top: 320, behavior: "smooth" });
                        }}
                        className="bg-red-600 hover:bg-red-500 text-white text-[13px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                      >
                        ▶ Watch Live Here
                      </button>
                    ) : (
                      <a
                        href={featuredUpcoming.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#5CE676] hover:bg-white text-[#0A0A0A] text-[13px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors"
                      >
                        Set Reminder on YouTube ↗
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveVideoId(featuredUpcoming.id);
                        window.scrollTo({ top: 320, behavior: "smooth" });
                      }}
                      className="bg-white/10 hover:bg-white/20 text-white text-[13px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                    >
                      ▶ Preview Stream
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2-Tab Switcher: Previous Sermons vs Upcoming on YouTube */}
          <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 mb-8 pb-3">
            <button
              type="button"
              onClick={() => setActiveTab("previous")}
              aria-pressed={activeTab === "previous"}
              className={`px-5 py-2.5 rounded-full text-[13.5px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === "previous"
                  ? "bg-[#141814] text-white shadow-sm"
                  : "bg-gray-100 text-[#1d1d23] hover:bg-gray-200"
              }`}
            >
              Previous Sermons ({previousSermons.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("upcoming")}
              aria-pressed={activeTab === "upcoming"}
              className={`px-5 py-2.5 rounded-full text-[13.5px] font-bold uppercase tracking-wider transition-all cursor-pointer inline-flex items-center gap-2 ${
                activeTab === "upcoming"
                  ? "bg-[#4F7942] text-white shadow-sm"
                  : "bg-gray-100 text-[#1d1d23] hover:bg-gray-200"
              }`}
            >
              <span>Upcoming on YouTube</span>
              <span
                className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                  activeTab === "upcoming"
                    ? "bg-[#5CE676] text-[#0A0A0A]"
                    : "bg-[#4F7942]/15 text-[#4F7942]"
                }`}
              >
                {upcomingSermons.length}
              </span>
            </button>
          </div>

          {/* Active Video Player Modal / Inline Player if clicked */}
          {activeVideoId && (
            <div className="mb-10 bg-black rounded-lg overflow-hidden shadow-xl relative">
              <div className="flex items-center justify-between bg-[#1d1d23] px-4 py-3 text-white">
                <span className="text-sm font-medium">
                  Now Playing:{" "}
                  {allLoaded.find((s) => s.id === activeVideoId)?.title}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveVideoId(null)}
                  className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded cursor-pointer"
                >
                  Close Player ✕
                </button>
              </div>
              <div className="aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`}
                  title="YouTube video player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          )}

          {activeTab === "upcoming" ? (
            upcomingSermons.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingSermons.map((stream) => {
                  const sched = formatLethbridgeTime(stream.scheduledStartTime);
                  const isLive = stream.status === "live";
                  return (
                    <div
                      key={stream.id}
                      className="bg-[#141814] text-white rounded-2xl overflow-hidden border border-[#5CE676]/40 shadow-lg flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveVideoId(stream.id);
                          window.scrollTo({ top: 320, behavior: "smooth" });
                        }}
                        className="relative aspect-video w-full bg-black overflow-hidden cursor-pointer text-left"
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${stream.id}/hqdefault.jpg`}
                          alt={stream.title}
                          className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-300"
                        />
                        <span
                          className={`absolute top-3 left-3 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full ${
                            isLive
                              ? "bg-red-600 text-white"
                              : "bg-[#5CE676] text-[#0A0A0A]"
                          }`}
                        >
                          {isLive ? "● LIVE NOW" : "UPCOMING ON YOUTUBE"}
                        </span>
                        {sched && (
                          <span className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-md border border-white/15 text-white text-[12px] font-semibold px-3 py-1 rounded-full">
                            {sched}
                          </span>
                        )}
                      </button>
                      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <h3 className="font-montserrat text-[18px] font-bold leading-snug">
                            {stream.title}
                          </h3>
                          <p className="text-[13.5px] text-white/75 line-clamp-2">
                            {stream.subtitle}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={stream.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`text-[12.5px] font-extrabold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors ${
                              isLive
                                ? "bg-red-600 hover:bg-red-500 text-white"
                                : "bg-[#5CE676] hover:bg-white text-[#0A0A0A]"
                            }`}
                          >
                            {isLive
                              ? "Watch Live on YouTube ↗"
                              : "Set Reminder on YouTube ↗"}
                          </a>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveVideoId(stream.id);
                              window.scrollTo({ top: 320, behavior: "smooth" });
                            }}
                            className="bg-white/10 hover:bg-white/20 text-white text-[12.5px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                          >
                            ▶ Preview Stream
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#141814] text-white rounded-2xl overflow-hidden border border-white/10 shadow-lg grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-5 relative aspect-video md:aspect-auto md:h-full min-h-[220px] bg-black">
                  <img
                    src="/images/hero-mission.jpg"
                    alt="RCCG New Life Chapel Live Service"
                    className="w-full h-full object-cover object-[center_25%] opacity-85"
                  />
                  <span className="absolute top-3 left-3 bg-[#5CE676] text-[#0A0A0A] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                    NEXT LIVE SERVICE
                  </span>
                </div>
                <div className="md:col-span-7 p-7 sm:p-9 space-y-4">
                  <h3 className="font-montserrat text-[22px] sm:text-[26px] font-bold">
                    Next Live Service on YouTube
                  </h3>
                  <p className="text-[15px] text-white/80 leading-relaxed">
                    No livestream is currently scheduled on YouTube yet, but we
                    stream live every week:
                  </p>
                  <ul className="space-y-1.5 text-[14.5px] text-[#8ce078] font-medium">
                    <li>• Sundays at 9:30 AM MT (Sunday School &amp; Worship)</li>
                    <li>• Wednesdays at 7:00 PM MT (Bible Study &amp; Communion)</li>
                  </ul>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={churchInfo.socials.youtubeLive}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#5CE676] hover:bg-white text-[#0A0A0A] text-[13px] font-extrabold uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
                    >
                      YouTube Live Channel ↗
                    </a>
                    <a
                      href={churchInfo.socials.youtubeChannel}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white/10 hover:bg-white/20 text-white text-[13px] font-bold uppercase tracking-wider px-6 py-3 rounded-full transition-colors"
                    >
                      Subscribe for Alerts ↗
                    </a>
                  </div>
                </div>
              </div>
            )
          ) : (
            <>
              {/* 3-Column YouTube Video Grid (Previous Sermons Only) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleSermons.map((sermon) => (
                  <div
                    key={sermon.id}
                    className="group bg-white border border-gray-100 rounded-md overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    {/* Video Thumbnail */}
                    <button
                      type="button"
                      onClick={() => {
                        setActiveVideoId(sermon.id);
                        window.scrollTo({ top: 320, behavior: "smooth" });
                      }}
                      className="relative aspect-video w-full bg-black overflow-hidden cursor-pointer text-left"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${sermon.id}/hqdefault.jpg`}
                        alt={sermon.subtitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                      />
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/10 transition-colors">
                        <div className="w-14 h-10 bg-[#ff0000] rounded-lg flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                          <svg
                            className="w-5 h-5 fill-current ml-0.5"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    </button>

                    {/* Title & Link */}
                    <div className="p-4 flex-grow flex flex-col justify-between">
                      <h3 className="text-[14px] font-semibold text-[#1d1d23] group-hover:text-[#4F7942] transition-colors leading-snug">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveVideoId(sermon.id);
                            window.scrollTo({ top: 320, behavior: "smooth" });
                          }}
                          className="text-left cursor-pointer"
                        >
                          {sermon.title}
                        </button>
                      </h3>
                      <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between text-[12px] text-gray-500">
                        <span className="truncate">{sermon.subtitle}</span>
                        <a
                          href={sermon.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#4F7942] hover:underline font-medium shrink-0 ml-2"
                        >
                          YouTube ↗
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Load More / Subscribe Footer Buttons */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                {hasMore ? (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#1d1d23] text-[14px] font-medium rounded transition-colors cursor-pointer"
                  >
                    Load More... ({previousSermons.length - visibleCount} more)
                  </button>
                ) : (
                  <a
                    href={churchInfo.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-[#1d1d23] text-[14px] font-medium rounded transition-colors"
                  >
                    View Full Archive on YouTube
                  </a>
                )}
                <a
                  href={churchInfo.socials.youtubeChannel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 bg-[#cd201f] hover:bg-[#b31b1a] text-white text-[14px] font-medium rounded flex items-center gap-2 transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 576 512">
                    <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
                  </svg>
                  <span>Subscribe</span>
                </a>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
