const PATHS = {
  search: <><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3.5 3.5" /></>,
  caret: <path d="M6 3.5 10.5 8 6 12.5" />,
  down: <path d="M3.5 6 8 10.5 12.5 6" />,
  back: <path d="M10 3.5 5.5 8 10 12.5" />,
  next: <path d="M6 3.5 10.5 8 6 12.5" />,
  check: <path d="m3.5 8.5 3 3 6-7" />,
  play: <path d="M5 3.2v9.6L12.5 8z" fill="currentColor" stroke="none" />,
  clock: <><circle cx="8" cy="8" r="5.5" /><path d="M8 5v3.2l2 1.3" /></>,
  list: <path d="M3 4.5h10M3 8h10M3 11.5h10" />,
  user: <><circle cx="8" cy="5.5" r="2.5" /><path d="M3 13.5c.8-2.4 2.7-3.5 5-3.5s4.2 1.1 5 3.5" /></>,
  logout: <path d="M9.5 3H13v10H9.5M6.5 5 3.5 8l3 3M3.5 8H10" />,
  shield: <path d="M8 2.2 13 4v4c0 3-2.2 5.1-5 5.8C5.2 13.1 3 11 3 8V4z" />,
  note: <path d="M3.5 2.5h6l3 3v8h-9zM9.5 2.5v3h3M5.5 8.5h5M5.5 11h3.5" />,
  mail: <><rect x="2.5" y="3.5" width="11" height="9" rx="1.2" /><path d="m3 4.5 5 4 5-4" /></>,
  eye: <><path d="M1.8 8S4 3.8 8 3.8 14.2 8 14.2 8 12 12.2 8 12.2 1.8 8 1.8 8z" /><circle cx="8" cy="8" r="1.8" /></>,
  menu: <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />,
  close: <path d="m4 4 8 8M12 4l-8 8" />,
  arrow: <path d="M3 8h10M9 4l4 4-4 4" />,
  layers: <path d="M8 2.5 14 5.5 8 8.5 2 5.5zM2 8.5l6 3 6-3M2 11l6 3 6-3" />,
  target: <><circle cx="8" cy="8" r="5.5" /><circle cx="8" cy="8" r="2.5" /><circle cx="8" cy="8" r=".4" fill="currentColor" /></>,
  resume: <><path d="M13.2 8A5.2 5.2 0 1 1 11.5 4.2" /><path d="M13.3 2.5v2.6h-2.6" /><path d="M6.8 6v4L10 8z" fill="currentColor" stroke="none" /></>,
  device: <><rect x="4.5" y="1.8" width="7" height="12.4" rx="1.4" /><path d="M7.2 12h1.6" /></>,
};

export default function Icon({ name, size = 16, className = "" }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
