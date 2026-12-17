// src/components/TaxiIcons.jsx — small original SVG icon set (no external icon fonts or images).
export function Svg({ children, size = 24, filled = false, viewBox = '0 0 24 24', ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconTime = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.4" /><path d="M12 7.4V12l3.2 2" /></Svg>
);
export const IconCoin = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.4" /><path d="M12 7.6v8.8M14.6 9.4c-.5-.7-1.4-1.1-2.6-1.1-1.5 0-2.5.7-2.5 1.8 0 2.8 5.2 1.3 5.2 4 0 1.1-1.1 1.9-2.7 1.9-1.2 0-2.2-.4-2.7-1.2" /></Svg>
);
export const IconPassenger = (p) => (
  <Svg {...p}><circle cx="12" cy="8.2" r="3.2" /><path d="M5.4 19.2c.6-3.3 3.1-5.2 6.6-5.2s6 1.9 6.6 5.2" /></Svg>
);
export const IconFlag = (p) => (
  <Svg {...p}><path d="M6 20V4.5" /><path d="M6 5h9.2l-1.4 3.3L15.2 12H6" /></Svg>
);
export const IconGauge = (p) => (
  <Svg {...p}><path d="M4 17a8 8 0 1 1 16 0" /><path d="M12 17l4.2-5.4" /><circle cx="12" cy="17" r="1.4" filled="currentColor" /></Svg>
);
export const IconNitro = (p) => (
  <Svg {...p}><path d="M13.2 3.5c.4 2.6-.8 4-2.2 5.5-1.5 1.6-2.6 3.2-2.1 5.6.9-1.4 1.9-2 2.9-2.4-.2 2.2.7 3.3 1.7 4.4 1-1.7 3.4-2.9 3.4-6.2 0-3.3-1.7-5.5-3.7-6.9Z" /><path d="M8.4 18.7c1 1.1 2.2 1.6 3.7 1.6s2.8-.5 3.7-1.6" /></Svg>
);
export const IconPause = (p) => (
  <Svg {...p}><rect x="7" y="5.5" width="3.4" height="13" rx="1.2" /><rect x="13.6" y="5.5" width="3.4" height="13" rx="1.2" /></Svg>
);
export const IconPlay = (p) => (
  <Svg {...p} filled><path d="M8 5.4v13.2c0 .9 1 1.4 1.7.9l9-6.6c.6-.4.6-1.4 0-1.8l-9-6.6c-.7-.5-1.7 0-1.7.9Z" /></Svg>
);
export const IconCamera = (p) => (
  <Svg {...p}><path d="M4.5 8.5h3l1.4-2h6.2l1.4 2h3v10h-15z" /><circle cx="12" cy="13.2" r="3.2" /></Svg>
);
export const IconMap = (p) => (
  <Svg {...p}><path d="M3.5 6.5 9 4.5l6 2 5.5-2v13l-5.5 2-6-2-5.5 2z" /><path d="M9 4.5v13M15 6.5v13" /></Svg>
);
export const IconHorn = (p) => (
  <Svg {...p}><path d="M4 10.5h3l5-3.5v10l-5-3.5H4z" /><path d="M15.5 9c1.1 1 1.7 2 1.7 3.2s-.6 2.2-1.7 3.2M18.2 6.6c1.7 1.6 2.6 3.4 2.6 5.6s-.9 4-2.6 5.6" /></Svg>
);
export const IconArrowLeft = (p) => (
  <Svg {...p}><path d="M14.5 5.5 8 12l6.5 6.5" /><path d="M8.5 12H20" /></Svg>
);
export const IconArrowRight = (p) => (
  <Svg {...p}><path d="M9.5 5.5 16 12l-6.5 6.5" /><path d="M15.5 12H4" /></Svg>
);
export const IconChevron = (p) => (
  <Svg {...p}><path d="M9 5.5 15.5 12 9 18.5" /></Svg>
);
export const IconGas = (p) => (
  <Svg {...p}><path d="M5.5 20V6.4c0-.8.6-1.4 1.4-1.4h4.2c.8 0 1.4.6 1.4 1.4V20" /><path d="M4.5 20h9" /><path d="M12.5 9.5h1.7c.8 0 1.3.5 1.3 1.3v4.4a1.8 1.8 0 0 0 3.6 0V9l-2.3-2.3" /><path d="M7.5 8.2h4" /></Svg>
);
export const IconBrake = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2.4" /><path d="M12 4.5v3M12 16.5v3M4.5 12h3M16.5 12h3" /></Svg>
);
export const IconDrift = (p) => (
  <Svg {...p}><path d="M4 16c3.5 0 5.5-1.4 7-4s3.4-4 6-4" /><path d="m14.5 5.5 3 2.5-3 2.5" /><path d="M4 8.5h4.5" /><path d="M4 12.5h3" /></Svg>
);
export const IconTilt = (p) => (
  <Svg {...p}><rect x="7.5" y="3.5" width="9" height="17" rx="2" transform="rotate(14 12 12)" /><path d="M3 7.5 5 12l-2 4.5M21 7.5 19 12l2 4.5" /></Svg>
);
export const IconWheel = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.2" /><circle cx="12" cy="12" r="2.6" /><path d="M12 3.8v5.6M5 15.7l5-3M19 15.7l-5-3" /></Svg>
);
export const IconTrophy = (p) => (
  <Svg {...p}><path d="M8 4.5h8v4a4 4 0 0 1-8 0z" /><path d="M8 5.5H4.5v1.5A3 3 0 0 0 7.5 10M16 5.5h3.5V7a3 3 0 0 1-3 3" /><path d="M12 12.5v4M8.5 20h7M9.5 20l.6-3.5h3.8l.6 3.5" /></Svg>
);
export const IconGarage = (p) => (
  <Svg {...p}><path d="M3.5 20V8.5L12 4l8.5 4.5V20" /><path d="M7 20v-7.5h10V20" /><path d="M7 16h10" /></Svg>
);
export const IconSettings = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="3.1" /><path d="M12 3.5v2.2M12 18.3v2.2M4.6 7.8l1.9 1.1M17.5 15.1l1.9 1.1M4.6 16.2l1.9-1.1M17.5 8.9l1.9-1.1" /></Svg>
);
export const IconClose = (p) => (
  <Svg {...p}><path d="M6 6l12 12M18 6 6 18" /></Svg>
);
export const IconShare = (p) => (
  <Svg {...p}><circle cx="6.5" cy="12" r="2.4" /><circle cx="17.5" cy="6.2" r="2.4" /><circle cx="17.5" cy="17.8" r="2.4" /><path d="m8.7 10.8 6.6-3.4M8.7 13.2l6.6 3.4" /></Svg>
);
export const IconCheck = (p) => (
  <Svg {...p}><path d="m4.5 12.5 5 5 10-11" /></Svg>
);
export const IconStar = (p) => (
  <Svg {...p} filled><path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z" /></Svg>
);
export const IconLock = (p) => (
  <Svg {...p}><rect x="5" y="10.5" width="14" height="9.5" rx="2" /><path d="M8.2 10.5V8a3.8 3.8 0 0 1 7.6 0v2.5" /><path d="M12 14.5v2" /></Svg>
);
export const IconGlobe = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.4" /><path d="M3.6 12h16.8M12 3.6c2.3 2.3 3.4 5.1 3.4 8.4s-1.1 6.1-3.4 8.4c-2.3-2.3-3.4-5.1-3.4-8.4S9.7 5.9 12 3.6Z" /></Svg>
);
export const IconSound = (p) => (
  <Svg {...p}><path d="M4.5 9.5h3l4-3.5v12l-4-3.5h-3z" /><path d="M15 9.2a4 4 0 0 1 0 5.6M17.6 6.6a7.6 7.6 0 0 1 0 10.8" /></Svg>
);
export const IconMusic = (p) => (
  <Svg {...p}><path d="M9 18V6.5l9-2v11" /><ellipse cx="6.6" cy="18" rx="2.6" ry="2" /><ellipse cx="15.6" cy="15.5" rx="2.6" ry="2" /></Svg>
);
export const IconVibrate = (p) => (
  <Svg {...p}><rect x="8" y="4.5" width="8" height="15" rx="2" /><path d="M4.5 9v6M19.5 9v6M2 10.5v3M22 10.5v3" /></Svg>
);
export const IconKeyboard = (p) => (
  <Svg {...p}><rect x="3" y="6.5" width="18" height="11" rx="2" /><path d="M6.5 10h1M10 10h1M13.5 10h1M17 10h1M6.5 13h1M10 13h1M13.5 13h1M17 13h1M8 16h8" /></Svg>
);
export const IconGamepad = (p) => (
  <Svg {...p}><path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 5.5l-.8 3.4a2.3 2.3 0 0 1-4.1.9L14.6 16H9.4l-1.4 1.8a2.3 2.3 0 0 1-4.1-.9l-.8-3.4A4.5 4.5 0 0 1 7.5 8Z" /><path d="M7.5 11v3M6 12.5h3M15.5 11.2h.1M17.5 13.2h.1" /></Svg>
);
export const IconRotate = (p) => (
  <Svg {...p}><path d="M4.5 9.5A8 8 0 1 1 5 15" /><path d="M4 5v5h5" /></Svg>
);
export const IconEngine = (p) => (
  <Svg {...p}><path d="M7 9h7l2.5 2.5H20v4h-2.5L15 18H9l-2-2H4v-5h3z" /><path d="M10 9V6.5h4V9M3 13h1M20 13h1" /></Svg>
);
export const IconHandling = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.2" /><circle cx="12" cy="12" r="2.4" /><path d="M12 3.8v5.6M5 15.7l5-3M19 15.7l-5-3" /></Svg>
);
export const IconPerson = IconPassenger;
export const IconFlagCheckered = (p) => (
  <Svg {...p}><path d="M6 20V4.5" /><path d="M6 5h12v9H6z" /><path d="M9 5v4.5M12 5v4.5M15 5v4.5M6 9.5h12" /></Svg>
);
