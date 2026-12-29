"use client";

/**
 * No More Delay: Crossover Service banner for rccgnlc.ca
 *
 * Use it at the top of the home page, above the current hero:
 *   <CrossoverHero />
 *
 * It counts down to 9:30 PM on December 31, 2026, switches to "We're live"
 * during the service, shows "Watch the replay" through Friday, and removes
 * itself at 12:00 AM on Saturday, January 2, 2027 (Alberta Time, UTC-6).
 */

import { useEffect, useState } from "react";

const START = Date.parse("2026-12-31T21:30:00-06:00");
const LIVE_END = Date.parse("2027-01-01T00:45:00-06:00");
const REMOVE_AT = Date.parse("2027-01-02T00:00:00-06:00");
const STREAM = "https://www.youtube.com/watch?v=fFdwlzdrLMc";
const MAP =
  "https://www.google.com/maps/search/?api=1&query=234+13+Street+North+Lethbridge+AB+T1H+2R7";
const IMG = "/images/crossover";

const NO_MORE = [
  "M1 232.7V8.7H53.2L176.5 157.9H151.9V8.7H214V232.7H161.8L38.5 83.5H63.1V232.7Z",
  "M513 232.7V8.7H565.2L657.7 161.1H630.3L720.7 8.7H772.8L773.4 232.7H715L714.5 97.5H724.4L657 210.7H628.9L559.3 97.5H571.4V232.7Z",
  "M1038 232.7V8.7H1138Q1187.1 8.7 1213.5 30.9Q1239.9 53.1 1239.9 91.5Q1239.9 116.9 1227.8 135.3Q1215.6 153.7 1193.3 163.5Q1171 173.2 1140.2 173.2H1073.2L1101.4 146.6V232.7ZM1176.5 232.7 1120.8 151.2H1188.2L1244.4 232.7ZM1101.4 153.5 1073.2 124.3H1136.5Q1156.3 124.3 1166.1 115.6Q1175.9 106.8 1175.9 91.5Q1175.9 76.1 1166.1 67.4Q1156.3 58.7 1136.5 58.7H1073.2L1101.4 29.4Z",
  "M1260.4 232.7V8.7H1435.8V57.8H1322.9V183.6H1440.1V232.7ZM1318.5 142.6V95.5H1422.5V142.6Z"
];
const DELAY = [
  "M0.2 560.3V264.9H139.9Q188.7 264.9 225.8 283Q262.9 301.1 283.8 334.1Q304.6 367.1 304.6 412.6Q304.6 457.8 283.8 490.9Q262.9 524 225.8 542.2Q188.7 560.3 139.9 560.3ZM83.8 493.8H136.2Q161.6 493.8 180.4 484.1Q199.3 474.5 209.8 456.1Q220.3 437.8 220.3 412.6Q220.3 386.9 209.8 368.8Q199.3 350.7 180.4 341.1Q161.6 331.4 136.2 331.4H83.8Z",
  "M334 560.3V264.9H565.3V329.7H416.4V495.5H570.9V560.3ZM410.6 441.5V379.3H547.8V441.5Z",
  "M602.8 560.3V264.9H686.4V494.1H827.2V560.3Z",
  "M833.1 560.3 963.5 264.9H1045.8L1176.4 560.3H1089.7L987.6 305.7H1020.4L918.4 560.3ZM904.4 502.8 925.9 441.3H1070.2L1091.8 502.8Z",
  "M1237.4 560.3V435.3L1256.6 485.5L1124.4 264.9H1212.9L1308.1 424.9H1257L1352.9 264.9H1434L1302.5 485.5L1321 435.3V560.3Z"
];

function Clock({ cx, hour, minute }: { cx: number; hour: number; minute: number }) {
  return (
    <g className="nmd-ring">
      <circle cx={cx} cy={120} r={104.4} fill="none" stroke="#EFE7D6" strokeWidth={31.2} />
      <g stroke="#DEA034" strokeLinecap="round">
        <g transform={`translate(${cx} 120) rotate(${hour})`}>
          <line className="nmd-hour" x1={0} y1={0} x2={0} y2={-55} strokeWidth={20.4} />
        </g>
        <g transform={`translate(${cx} 120) rotate(${minute})`}>
          <line className="nmd-minute" x1={0} y1={0} x2={0} y2={-75.6} strokeWidth={14.4} />
        </g>
      </g>
    </g>
  );
}

export default function CrossoverHero() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  if (now !== null && now >= REMOVE_AT) return null;

  const live = now !== null && now >= START && now < LIVE_END;
  const replay = now !== null && now >= LIVE_END && now < REMOVE_AT;
  const s = now === null ? null : Math.max(0, Math.floor((START - now) / 1000));
  const parts: [string, number | null][] = [
    ["days", s === null ? null : Math.floor(s / 86400)],
    ["hours", s === null ? null : Math.floor(s / 3600) % 24],
    ["minutes", s === null ? null : Math.floor(s / 60) % 60],
    ["seconds", s === null ? null : s % 60],
  ];

  return (
    <section className="nmd" aria-label="No More Delay, Crossover Service">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <img className="nmd-fill" src={`${IMG}/paper.webp`} alt="" />
      <div className="nmd-light" aria-hidden="true" />
      <div className="nmd-person">
        <img
          src={`${IMG}/worship.webp`}
          width={1120}
          height={1322}
          alt="A New Life Chapel member worshipping with both hands raised"
        />
      </div>

      <div className="nmd-wrap">
        <div className="nmd-copy">
          <h2 className="nmd-title">
            <span className="nmd-sr">No More Delay</span>
            <svg viewBox="0 0 1442 562" aria-hidden="true" focusable="false">
              <svg x={0} y={0} width={1442} height={242} viewBox="0 0 1442 242">
                {NO_MORE.map((d, i) => (
                  <path key={i} className="nmd-l" style={{ animationDelay: `${0.1 + i * 0.09}s` }} d={d} fill="#EFE7D6" />
                ))}
                <Clock cx={346.5} hour={-5} minute={-60} />
                <Clock cx={903.5} hour={0} minute={0} />
              </svg>
              <svg x={0} y={250} width={1442} height={312} viewBox="0 250 1442 312">
                {DELAY.map((d, i) => (
                  <path key={i} className="nmd-l" style={{ animationDelay: `${0.35 + i * 0.08}s` }} d={d} fill="#EFE7D6" />
                ))}
              </svg>
            </svg>
          </h2>

          <p className="nmd-kind nmd-in" style={{ animationDelay: "0.9s" }}>Crossover Service</p>
          <p className="nmd-when nmd-in" style={{ animationDelay: "1s" }}>
            Thursday, December 31, 9:30 PM
            <br />
            234 13 Street North, Lethbridge
          </p>

          <div className="nmd-in" style={{ animationDelay: "1.15s" }}>
            {live ? (
              <p className="nmd-live">We&rsquo;re live now</p>
            ) : replay ? (
              <p className="nmd-live">Watch the replay</p>
            ) : (
              <dl className="nmd-count" role="timer" aria-label="Time until the service starts">
                {parts.map(([label, n]) => (
                  <div key={label}>
                    <dd>{n === null ? "00" : label === "days" ? n : String(n).padStart(2, "0")}</dd>
                    <dt>{label}</dt>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <div className="nmd-foot nmd-in" style={{ animationDelay: "1.3s" }}>
            <div className="nmd-go">
              <a className="nmd-btn nmd-btn-main" href={live || replay ? STREAM : MAP} target="_blank" rel="noopener noreferrer">
                {live ? "Watch live" : replay ? "Watch replay" : "Get directions"}
              </a>
              <a className="nmd-btn" href={live || replay ? MAP : STREAM} target="_blank" rel="noopener noreferrer">
                {live || replay ? "Get directions" : "Watch online"}
              </a>
            </div>
            <div className="nmd-logos">
              <img src={`${IMG}/new-life-chapel.webp`} width={420} height={218} alt="New Life Chapel" />
              <img src={`${IMG}/hilltop-church.webp`} width={360} height={308} alt="The Hilltop Church" />
            </div>
          </div>
        </div>
      </div>
      <img className="nmd-fill nmd-creases" src={`${IMG}/creases.webp`} alt="" />
    </section>
  );
}

const CSS = `
.nmd{position:relative;overflow:hidden;isolation:isolate;background:#121210;color:#EFE7D6;font-family:var(--font-montserrat),Montserrat,"Montserrat Fallback",system-ui,sans-serif;min-height:max(86vh,680px);display:flex;align-items:center}
.nmd *{box-sizing:border-box}
.nmd p,.nmd h2,.nmd dl,.nmd dd{margin:0}
.nmd img{display:block;max-width:none}
.nmd-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.nmd-fill{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.nmd-creases{z-index:3}
.nmd-light{position:absolute;left:-30%;top:-60%;width:90%;height:220%;background:radial-gradient(closest-side,rgba(239,214,170,.15),rgba(239,214,170,0));animation:nmd-light 16s ease-in-out infinite alternate;pointer-events:none}
.nmd-person{--w:max(min(56vw,118vh),calc(50vw - 90px));position:absolute;right:min(56vw,calc(50vw + 100px));bottom:calc(var(--w)*-.46);width:var(--w);z-index:1;pointer-events:none;animation:nmd-enter 1.4s cubic-bezier(.16,.84,.24,1) both}
.nmd-person img{width:100%;height:auto;transform-origin:100% 100%;animation:nmd-sway 18s ease-in-out infinite alternate}
.nmd-wrap{width:100%;max-width:1280px;margin:0 auto;padding:56px 32px;display:flex;justify-content:flex-end}
.nmd-copy{width:min(56%,700px)}
.nmd-title{position:relative;z-index:2}
.nmd-title svg{display:block;width:100%;height:auto}
.nmd-l{animation:nmd-rise 1.1s cubic-bezier(.16,1,.3,1) both}
.nmd-ring{animation:nmd-rise 1.1s .22s cubic-bezier(.16,1,.3,1) both}
.nmd-hour,.nmd-minute{transform-box:view-box;transform-origin:0 0}
.nmd-hour{animation:nmd-hour 14s 1s infinite both}
.nmd-minute{animation:nmd-minute 14s 1s infinite both}
.nmd .nmd-kind{margin-top:30px;font-size:clamp(24px,2.5vw,34px);font-weight:700;letter-spacing:-.03em;line-height:1.1}
.nmd .nmd-when{margin-top:12px;font-size:clamp(17px,1.5vw,20px);font-weight:600;line-height:1.5;letter-spacing:-.01em}
.nmd .nmd-count{display:flex;gap:clamp(18px,2.6vw,36px);margin-top:28px}
.nmd-count>div{display:flex;flex-direction:column;min-width:2.1ch}
.nmd-count dd{font-size:clamp(36px,4.3vw,58px);font-weight:800;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.nmd-count dt{margin-top:6px;font-size:14px;font-weight:600;color:#C9C1B0}
.nmd .nmd-live{margin-top:28px;font-size:clamp(32px,4vw,52px);font-weight:800;letter-spacing:-.04em;line-height:1;color:#DEA034}
.nmd-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;margin-top:32px}
.nmd-go{display:flex;flex-wrap:wrap;gap:12px}
.nmd-btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 28px;border-radius:999px;border:1.5px solid rgba(239,231,214,.55);color:#EFE7D6;font-size:16px;font-weight:700;letter-spacing:-.01em;text-decoration:none;white-space:nowrap;transition:background-color .2s,color .2s,border-color .2s}
.nmd-btn:hover{background:rgba(239,231,214,.14)}
.nmd-btn-main{background:#EFE7D6;border-color:#EFE7D6;color:#151513}
.nmd-btn-main:hover{background:#DEA034;border-color:#DEA034}
.nmd-btn:focus-visible{outline:3px solid #DEA034;outline-offset:3px}
.nmd-logos{display:flex;align-items:center;gap:18px}
.nmd-logos img:first-child{width:104px;height:auto}
.nmd-logos img:last-child{width:84px;height:auto}
.nmd-in{position:relative;z-index:4;animation:nmd-in .9s cubic-bezier(.16,.84,.24,1) both}
@media (max-width:899px){
.nmd{flex-direction:column;align-items:stretch;min-height:0}
.nmd-wrap{padding:40px 20px 0;display:block;order:1}
.nmd-copy{width:100%;max-width:560px;margin:0 auto}
.nmd-person{--w:108vw;position:relative;order:2;right:auto;bottom:auto;margin:20px 0 calc(var(--w)*-.56) calc(50% - var(--w)*.5)}
.nmd .nmd-count{gap:0;justify-content:space-between;max-width:400px}
.nmd-go{width:100%}
.nmd-btn{flex:1 1 140px;padding:0 14px}
.nmd-foot{gap:22px}
}
@keyframes nmd-rise{from{transform:translateY(112%)}to{transform:none}}
@keyframes nmd-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes nmd-enter{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:none}}
@keyframes nmd-sway{from{transform:none}to{transform:translateX(-10px) scale(1.03)}}
@keyframes nmd-light{from{transform:translateX(0)}to{transform:translateX(95%)}}
@keyframes nmd-hour{0%{transform:rotate(-360deg);animation-timing-function:cubic-bezier(.6,0,.2,1)}42%,100%{transform:rotate(0)}}
@keyframes nmd-minute{0%{transform:rotate(-1080deg);animation-timing-function:cubic-bezier(.6,0,.2,1)}42%,100%{transform:rotate(0)}}
@media (prefers-reduced-motion:reduce){.nmd *{animation:none!important;transition:none!important}}
`;
