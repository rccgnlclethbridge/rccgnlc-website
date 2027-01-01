import { NextResponse } from "next/server";
import { churchInfo, sermonsList, SermonItem } from "@/data/churchData";

interface StreamMeta {
  status: "live" | "upcoming" | "previous";
  scheduledStartTime?: string;
}

async function inspectStreamStatus(
  videoId: string,
  views: number | null
): Promise<StreamMeta> {
  try {
    const res = await fetch(`https://www.youtube.com/watch?v=${videoId}`, {
      next: { revalidate: 600 },
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    if (!res.ok) {
      return { status: views === 0 ? "upcoming" : "previous" };
    }

    const html = await res.text();
    const isLiveNow = /"isLiveNow":true/.test(html);
    const isUpcoming = /"isUpcoming":true/.test(html);
    const schedMatch = html.match(/"scheduledStartTime":"(\d+)"/);
    const scheduledStartTime = schedMatch
      ? new Date(Number(schedMatch[1]) * 1000).toISOString()
      : undefined;

    if (isLiveNow) {
      return { status: "live", scheduledStartTime };
    }
    if (isUpcoming) {
      return { status: "upcoming", scheduledStartTime };
    }
    return { status: "previous" };
  } catch {
    return { status: views === 0 ? "upcoming" : "previous" };
  }
}

export async function GET() {
  try {
    const feedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${churchInfo.socials.youtubeChannelId}`;
    const response = await fetch(feedUrl, {
      next: { revalidate: 600 }, // Refresh every 10 minutes automatically
    });

    if (!response.ok) {
      return NextResponse.json({
        sermons: sermonsList,
        upcoming: [],
        previous: sermonsList,
        source: "fallback",
      });
    }

    const xml = await response.text();
    const entries = xml.match(/<entry>([\s\S]*?)<\/entry>/g) || [];

    const rawItems = entries
      .map((entry) => {
        const idMatch = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/);
        const titleMatch = entry.match(/<title>([^<]+)<\/title>/);
        const descMatch = entry.match(
          /<media:description>([\s\S]*?)<\/media:description>/
        );
        const pubMatch = entry.match(/<published>([^<]+)<\/published>/);
        const viewsMatch = entry.match(/<media:statistics[^>]*views="(\d+)"/);

        const id = idMatch ? idMatch[1].trim() : "";
        const title = titleMatch
          ? titleMatch[1]
              .replace(/&amp;/g, "&")
              .replace(/&#39;/g, "'")
              .replace(/&quot;/g, '"')
              .trim()
          : "Sermon Message";
        const rawDesc = descMatch ? descMatch[1].trim() : "";
        const firstLine =
          rawDesc.split("\n")[0]?.trim() ||
          "RCCG New Life Chapel Lethbridge";
        const views = viewsMatch ? Number(viewsMatch[1]) : null;

        return {
          id,
          title,
          subtitle: firstLine,
          url: `https://www.youtube.com/watch?v=${id}`,
          publishedAt: pubMatch ? pubMatch[1].trim() : undefined,
          views,
        };
      })
      .filter((item) => Boolean(item.id));

    if (rawItems.length === 0) {
      return NextResponse.json({
        sermons: sermonsList,
        upcoming: [],
        previous: sermonsList,
        source: "fallback",
      });
    }

    const parsedSermons: SermonItem[] = await Promise.all(
      rawItems.map(async (item, index) => {
        const meta: StreamMeta =
          index < 3 || item.views === 0
            ? await inspectStreamStatus(item.id, item.views)
            : { status: "previous" };

        return {
          id: item.id,
          title: item.title,
          subtitle: item.subtitle,
          url: item.url,
          publishedAt: item.publishedAt,
          status: meta.status,
          ...(meta.scheduledStartTime
            ? { scheduledStartTime: meta.scheduledStartTime }
            : {}),
        };
      })
    );

    const upcoming = parsedSermons
      .filter((s) => s.status === "live" || s.status === "upcoming")
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === "live" ? -1 : 1;
        // Soonest service first; streams without a known start time go last
        const startTime = (s: SermonItem) =>
          s.scheduledStartTime
            ? Date.parse(s.scheduledStartTime)
            : Number.MAX_SAFE_INTEGER;
        return startTime(a) - startTime(b);
      });

    const previous = parsedSermons.filter((s) => s.status === "previous");

    return NextResponse.json({
      sermons: parsedSermons,
      upcoming,
      previous,
      source: "youtube-live-rss",
    });
  } catch {
    return NextResponse.json({
      sermons: sermonsList,
      upcoming: [],
      previous: sermonsList,
      source: "fallback",
    });
  }
}
