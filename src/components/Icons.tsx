import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};
const make = (d: React.ReactNode) =>
  function Icon({ className = "h-5 w-5", ...p }: P) {
    return (
      <svg {...base} className={className} {...p}>
        {d}
      </svg>
    );
  };

export const IconSearch = make(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
export const IconList = make(<><rect x="5" y="3.5" width="14" height="17" rx="2.5" /><path d="M9 3.5V5h6V3.5M8.5 10h7M8.5 13.5h7M8.5 17h4" /></>);
export const IconMenu = make(<path d="M4 7h16M4 12h16M4 17h10" />);
export const IconClose = make(<path d="M6 6l12 12M18 6 6 18" />);
export const IconArrow = make(<path d="M5 12h14m-5-5 5 5-5 5" />);
export const IconMic = make(<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" /></>);
export const IconPhone = make(<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />);
export const IconMail = make(<><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="m4 7 8 6 8-6" /></>);
export const IconTruck = make(<><path d="M3 6h11v10H3zM14 9.5h4l3 3.5v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></>);
export const IconShield = make(<><path d="M12 3 5 6v5.5c0 4.5 3 8 7 9.5 4-1.5 7-5 7-9.5V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>);
export const IconChat = make(<path d="M4 12a8 8 0 1 1 3.6 6.7L4 20l1.2-3.6A7.9 7.9 0 0 1 4 12Z" />);
export const IconTag = make(<><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8.5" r="1.3" /></>);
export const IconLeaf = make(<><path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" /><path d="M5 19c3-4 6-7 10-9.5" /></>);
export const IconDownload = make(<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 20h14" />);
export const IconCheck = make(<path d="m5 12.5 4.5 4.5L19 7.5" />);
export const IconPlus = make(<path d="M12 5v14M5 12h14" />);
export const IconMinus = make(<path d="M5 12h14" />);
export const IconTrash = make(<path d="M4.5 7h15M10 11v6m4-6v6M6.5 7l1 12.5h9l1-12.5M9.5 7V4.5h5V7" />);
export const IconPin = make(<><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>);
export const IconClock = make(<><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>);
export const IconBuilding = make(<path d="M4 21V5l8-2v18M12 8h8v13M7.5 8h1M7.5 12h1M7.5 16h1M15.5 12h1M15.5 16h1M2.5 21h19" />);
export const IconStore = make(<path d="M3.5 9.5 5 4h14l1.5 5.5a2.7 2.7 0 0 1-5.2.8 2.7 2.7 0 0 1-5.2 0 2.7 2.7 0 0 1-5.2-.8ZM5 11.5V20h14v-8.5M10 20v-5h4v5" />);
export const IconBed = make(<path d="M3 18V6m0 8h18v4M3 11h18v3M7.5 11V9h5v2" />);
export const IconHome = make(<path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4v-9.5Z" />);
export const IconUtensils = make(<path d="M7 3v8m-2.5-8v5a2.5 2.5 0 0 0 5 0V3M7 11v10M16.5 21V3c-2 1-3 3.5-3 7h3" />);
export const IconCross = make(<path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5V4Z" />);

export function IconViber({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M11.4 2C7.6 2 4.1 3 3.4 7.4c-.4 2.6-.3 5.2.3 7.6.6 2.3 2.1 3.6 4.3 4.2v2.4c0 .5.6.7.9.4l2.4-2.5c3.4.2 6.8-.3 8.5-2.2 1.6-1.8 1.8-5 1.4-8.6C20.6 3.6 17 2 11.4 2Zm5.3 13.6c-.4.6-1.1 1.2-1.9 1-2.5-.7-5-2.4-6.7-4.6-1-1.3-1.8-2.8-2.2-4.3-.2-.8.5-1.5 1.1-1.9.5-.3 1-.2 1.3.2l1.1 1.5c.3.4.2 1-.2 1.3l-.4.3c-.3.2-.3.5-.2.8.6 1.6 1.8 2.9 3.4 3.6.3.1.6 0 .8-.2l.3-.4c.3-.4.9-.5 1.3-.2l1.5 1.1c.4.3.5.9.2 1.3h.6ZM12.6 6.3c2.4.2 4.2 2 4.4 4.4 0 .3-.2.5-.5.5s-.4-.2-.5-.5c-.2-1.9-1.6-3.3-3.5-3.4-.3 0-.5-.2-.5-.5s.3-.5.6-.5Zm.2 1.9c1.3.1 2.2 1 2.3 2.3 0 .3-.2.5-.5.5s-.5-.2-.5-.5c0-.7-.6-1.3-1.3-1.3-.3 0-.5-.3-.5-.6s.2-.4.5-.4Z" />
    </svg>
  );
}

export function IconMessenger({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.4 2 2 6.1 2 11.7c0 2.9 1.2 5.5 3.2 7.2v3.4l3.1-1.7c1.1.3 2.3.5 3.7.5 5.6 0 10-4.1 10-9.7S17.6 2 12 2Zm1 13-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7L13 15Z" />
    </svg>
  );
}

export function IconFacebook({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
    </svg>
  );
}
export function IconInstagram({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function IconTiktok({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M16.6 3h-3.1v12.2a2.7 2.7 0 1 1-2.7-2.7c.3 0 .5 0 .8.1V9.4a5.8 5.8 0 1 0 5 5.8V9a7 7 0 0 0 4.1 1.3V7.2A4.1 4.1 0 0 1 16.6 3Z" />
    </svg>
  );
}
