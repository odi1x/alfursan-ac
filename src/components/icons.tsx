type IconProps = { className?: string };

const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function UsersIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M15.5 19.5v-1.3a3.5 3.5 0 0 0-3.5-3.5H7.8a3.5 3.5 0 0 0-3.5 3.5v1.3" />
      <circle cx="9.9" cy="8.2" r="3.2" />
      <path d="M16.4 5.3a3.2 3.2 0 0 1 0 6" />
      <path d="M19.7 19.5v-1.3a3.5 3.5 0 0 0-2.6-3.4" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M12 7.6V12l3 1.9" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <rect x="3.6" y="5.2" width="16.8" height="15.2" rx="2.6" />
      <path d="M3.6 9.6h16.8M8.2 3.4v3.2M15.8 3.4v3.2" />
      <circle cx="8.4" cy="13.6" r=".9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="13.6" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ShirtIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M8.4 4.2 12 6.6l3.6-2.4 4.2 2.3-1.6 4.1-2.5-.9v10.1H8.3V9.7l-2.5.9-1.6-4.1z" />
      <path d="M9.7 4.9c.4 1.4 1.3 2.2 2.3 2.2s1.9-.8 2.3-2.2" />
    </svg>
  );
}

export function SparklesIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M10.6 3.6 12 7.4l3.8 1.4L12 10.2l-1.4 3.8-1.4-3.8L5.4 8.8 9.2 7.4z" />
      <path d="M17.4 13.4l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 3.4l2.6 5.3 5.9.9-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.9z"
        fill="currentColor"
      />
    </svg>
  );
}

export function StarOutlineIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M12 3.4l2.6 5.3 5.9.9-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.9z" />
    </svg>
  );
}

export function TagIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M4.2 11.4V5.6a1.4 1.4 0 0 1 1.4-1.4h5.8l8.4 8.4a1.4 1.4 0 0 1 0 2L13.8 20.6a1.4 1.4 0 0 1-2 0L3.4 12.2a1.4 1.4 0 0 1-.2-.8z" />
      <circle cx="8.1" cy="8.1" r="1.4" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M12 20.8s6.8-5.2 6.8-10.6a6.8 6.8 0 1 0-13.6 0C5.2 15.6 12 20.8 12 20.8z" />
      <circle cx="12" cy="10.2" r="2.6" />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3a8.2 8.2 0 1 1 7 3.8zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4 0-.5.1-.7l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.2-.2 3.8a11.6 11.6 0 0 0 4.5 4.3c1.7.8 2.5.9 3.3.7.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0 0-.2-.1-.5-.1z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M6.5 9.5 12 15l5.5-5.5" />
    </svg>
  );
}

export function QuestionIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M9.7 9.6a2.4 2.4 0 1 1 3.4 2.2c-.7.4-1.1 1-1.1 1.7v.3" />
      <circle cx="12" cy="16.6" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function CompassIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <circle cx="12" cy="12" r="8.4" />
      <path d="M15.4 8.6 13 13l-4.4 2.4L11 11z" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M5 12.8 9.6 17.2 19 7.6" />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5" />
    </svg>
  );
}

export function ExternalLinkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} {...STROKE}>
      <path d="M14 4.5h5.5V10" />
      <path d="M19.5 4.5 11 13" />
      <path d="M18 14.5v4a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1h4" />
    </svg>
  );
}

const ICON_MAP: Record<string, (props: IconProps) => React.ReactElement> = {
  users: UsersIcon,
  clock: ClockIcon,
  calendar: CalendarIcon,
  shirt: ShirtIcon,
  sparkles: SparklesIcon,
  star: StarIcon,
  tag: TagIcon,
  pin: PinIcon,
  phone: PhoneIcon,
  question: QuestionIcon,
  compass: CompassIcon,
  whatsapp: WhatsAppIcon,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Cmp = ICON_MAP[name] || SparklesIcon;
  return <Cmp className={className} />;
}
