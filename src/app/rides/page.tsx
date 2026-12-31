"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { churchInfo } from "@/data/churchData";

/** When the Crossover ride form closes (Alberta stays on UTC-6). The Sunday wording comes back after this. */
const CROSSOVER_CLOSES = Date.parse("2027-01-01T01:00:00-06:00");

const everyMinute = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};

export default function RidesPage() {
  const crossover = useSyncExternalStore(
    everyMinute,
    () => Date.now() < CROSSOVER_CLOSES,
    () => false,
  );

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // If the portal triggers a switch to Hilltop, direct immediately to the Hilltop site
      if (
        (event.data?.type === "SWITCH_CHURCH" && event.data?.church === "hilltop") ||
        (event.data?.type === "NAVIGATE" && event.data?.url?.includes("thehilltopch.ca"))
      ) {
        window.location.href = event.data.url || "https://thehilltopch.ca/rides";
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <div className="w-full py-8 md:py-12 bg-[#fbfdfa]">
      {/* Top Direct Navigation Banner */}
      <div className="max-w-[720px] mx-auto px-4 mb-5">
        <div className="bg-white border border-[#4F7942]/20 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4F7942] animate-pulse shrink-0" />
              <p className="text-[14px] font-bold text-[#141814]">
                {crossover
                  ? "Crossover Rides, tonight 9:30 PM"
                  : "RCCG New Life Chapel Sunday Rides (9:30 AM Service)"}
              </p>
            </div>

          <a
            href="https://www.thehilltopch.ca/rides"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-montserrat text-[12.5px] font-bold px-4 py-2.5 rounded-full transition-all shadow-xs shrink-0"
            title="Looking for Hilltop Youth Church Rides? Go to thehilltopch.ca/rides"
          >
            <span>Go to Hilltop Rides (12:00 PM)</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      {/* Embedded Live Rides Booking System */}
      <div className="max-w-[720px] mx-auto px-[10px]">
        <div className="rounded-[20px] overflow-hidden shadow-[0_10px_35px_rgba(0,0,0,0.1)] isolate bg-white">
          <iframe
            src="https://www.thehilltopch.ca/rides?church=new-life&theme=light"
            width="100%"
            height="1020"
            allow="clipboard-write"
            title={crossover ? "Crossover Rides - RCCG New Life Chapel" : "Sunday Rides - RCCG New Life Chapel"}
            className="block w-full min-h-[850px] h-[1020px] border-0"
          />
        </div>
      </div>
    </div>
  );
}
