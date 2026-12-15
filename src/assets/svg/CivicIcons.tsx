import type { ReactNode, SVGProps } from "react";

type CivicIconProps = SVGProps<SVGSVGElement>;

function IconBase({
  children,
  ...props
}: CivicIconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** 20px frame variant used by the "How It Works" step icons. */
function StepIconBase({
  children,
  ...props
}: CivicIconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.67}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** 16px frame variant used inside the city map markers. */
function MarkerIconBase({
  children,
  ...props
}: CivicIconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.33}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Road with a broken centre line — used for the "Road Damage" category. */
export function RoadDamageIcon(props: CivicIconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 6L21 6C21.55 6 22 6.45 22 7L22 13C22 13.55 21.55 14 21 14L3 14C2.45 14 2 13.55 2 13L2 7C2 6.45 2.45 6 3 6" />
      <path d="M17 14L17 21" />
      <path d="M7 14L7 21" />
      <path d="M17 3L17 6" />
      <path d="M7 3L7 6" />
      <path d="M10 14L2.3 6.3" />
      <path d="M14 6L21.7 13.7" />
      <path d="M8 6L16 14" />
    </IconBase>
  );
}

/** Hanging street lamp — used for the "Streetlight Problems" category. */
export function StreetlightIcon(props: CivicIconProps) {
  return (
    <IconBase {...props}>
      <path d="M15 14C15.2 13 15.7 12.3 16.5 11.5C17.5 10.6 18 9.3 18 8C18 4.69 15.31 2 12 2C8.69 2 6 4.69 6 8C6 9 6.2 10.2 7.5 11.5C8.2 12.2 8.8 13 9 14" />
      <path d="M9 18L15 18" />
      <path d="M10 22L14 22" />
    </IconBase>
  );
}

/** Two water droplets — used for the "Water Leakage" category. */
export function WaterLeakageIcon(props: CivicIconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 16.3C9.2 16.3 11 14.47 11 12.25C11 11.09 10.43 9.99 9.29 9.06C8.15 8.13 7.29 6.75 7 5.3C6.71 6.75 5.86 8.14 4.71 9.06C3.56 9.98 3 11.1 3 12.25C3 14.47 4.8 16.3 7 16.3" />
      <path d="M12.56 6.6C13.25 5.5 13.73 4.29 14 3.02C14.5 5.52 16 7.92 18 9.52C20 11.12 21 13.02 21 15.02C21.01 17.85 19.32 20.4 16.71 21.49C14.1 22.58 11.09 21.99 9.09 19.99" />
    </IconBase>
  );
}

/** Storm drain with dripping grate — used for the "Drainage Issues" category. */
export function DrainageIcon(props: CivicIconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 14.9C1.96 12.82 1.43 9.7 2.65 7.06C3.88 4.42 6.6 2.81 9.51 3.02C12.41 3.23 14.88 5.21 15.71 8L17.5 8C19.48 8 21.23 9.3 21.81 11.19C22.38 13.09 21.65 15.14 20 16.24" />
      <path d="M16 14L16 20" />
      <path d="M8 14L8 20" />
      <path d="M12 16L12 22" />
    </IconBase>
  );
}

/** Refuse bin — used for the "Waste Management" category. */
export function WasteManagementIcon(props: CivicIconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 11L10 17" />
      <path d="M14 11L14 17" />
      <path d="M19 6L19 20C19 21.1 18.1 22 17 22L7 22C5.9 22 5 21.1 5 20L5 6" />
      <path d="M3 6L21 6" />
      <path d="M8 6L8 4C8 2.9 8.9 2 10 2L14 2C15.1 2 16 2.9 16 4L16 6" />
    </IconBase>
  );
}

/** Park bench — used for the "Public Infrastructure" category. */
export function PublicInfrastructureIcon(props: CivicIconProps) {
  return (
    <IconBase {...props}>
      <path d="M10 18L10 11" />
      <path d="M11.12 2.2C11.67 1.93 12.33 1.93 12.88 2.2L20.72 6.05C20.93 6.15 21.04 6.39 20.99 6.61C20.94 6.84 20.73 7 20.5 7L3.5 7C3.27 7 3.07 6.84 3.01 6.61C2.96 6.39 3.07 6.15 3.28 6.05L11.12 2.2" />
      <path d="M14 18L14 11" />
      <path d="M18 18L18 11" />
      <path d="M3 22L21 22" />
      <path d="M6 18L6 11" />
    </IconBase>
  );
}

/** Camera — "Report" step of the how-it-works sequence. */
export function CameraIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M11.66 3.33C12.28 3.33 12.84 3.67 13.13 4.21L13.54 4.96C13.83 5.5 14.39 5.83 15 5.83L16.67 5.83C17.59 5.83 18.33 6.58 18.33 7.5L18.33 15C18.33 15.92 17.59 16.67 16.67 16.67L3.33 16.67C2.41 16.67 1.67 15.92 1.67 15L1.67 7.5C1.67 6.58 2.41 5.83 3.33 5.83L5 5.83C5.61 5.83 6.17 5.5 6.46 4.96L6.87 4.21C7.16 3.67 7.72 3.33 8.34 3.33L11.66 3.33" />
      <path d="M7.5 10.83C7.5 12.21 8.62 13.33 10 13.33C11.38 13.33 12.5 12.21 12.5 10.83C12.5 9.45 11.38 8.33 10 8.33C8.62 8.33 7.5 9.45 7.5 10.83" />
    </StepIconBase>
  );
}

/** Clipboard with a tick — "Review" step of the how-it-works sequence. */
export function ClipboardCheckIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M7.5 1.67L12.5 1.67C12.96 1.67 13.33 2.04 13.33 2.5L13.33 4.17C13.33 4.63 12.96 5 12.5 5L7.5 5C7.04 5 6.67 4.63 6.67 4.17L6.67 2.5C6.67 2.04 7.04 1.67 7.5 1.67" />
      <path d="M13.33 3.33L15 3.33C15.92 3.33 16.67 4.08 16.67 5L16.67 16.67C16.67 17.59 15.92 18.33 15 18.33L5 18.33C4.08 18.33 3.33 17.59 3.33 16.67L3.33 5C3.33 4.08 4.08 3.33 5 3.33L6.67 3.33" />
      <path d="M7.5 11.67L9.17 13.33L12.5 10" />
    </StepIconBase>
  );
}

/** Pulse line — "Track" step of the how-it-works sequence. */
export function ActivityIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M18.33 10L16.27 10C15.52 10 14.86 10.5 14.66 11.22L12.7 18.18C12.67 18.27 12.59 18.33 12.5 18.33C12.41 18.33 12.33 18.27 12.3 18.18L7.7 1.82C7.67 1.73 7.59 1.67 7.5 1.67C7.41 1.67 7.33 1.73 7.3 1.82L5.34 8.78C5.14 9.5 4.49 10 3.74 10L1.67 10" />
    </StepIconBase>
  );
}

/** Double tick — "Resolve" step of the how-it-works sequence. */
export function DoubleCheckIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M15 5L5.83 14.17L1.67 10" />
      <path d="M18.33 8.33L12.08 14.58L10.83 13.33" />
    </StepIconBase>
  );
}

/** Cracked road in perspective — city map marker for road damage. */
export function MapRoadIcon(props: CivicIconProps) {
  return (
    <MarkerIconBase {...props}>
      <path d="M2 4L14 4C14.37 4 14.67 4.3 14.67 4.67L14.67 8.67C14.67 9.03 14.37 9.33 14 9.33L2 9.33C1.63 9.33 1.33 9.03 1.33 8.67L1.33 4.67C1.33 4.3 1.63 4 2 4" />
      <path d="M11.33 9.33L11.33 14" />
      <path d="M4.67 9.33L4.67 14" />
      <path d="M11.33 2L11.33 4" />
      <path d="M4.67 2L4.67 4" />
      <path d="M6.67 9.33L1.53 4.2" />
      <path d="M9.33 4L14.47 9.13" />
      <path d="M5.33 4L10.67 9.33" />
    </MarkerIconBase>
  );
}

/** Light bulb — city map marker for streetlight reports. */
export function MapLightIcon(props: CivicIconProps) {
  return (
    <MarkerIconBase {...props}>
      <path d="M10 9.33C10.13 8.67 10.47 8.2 11 7.67C11.67 7.07 12 6.2 12 5.33C12 3.13 10.21 1.33 8 1.33C5.79 1.33 4 3.13 4 5.33C4 6 4.13 6.8 5 7.67C5.47 8.13 5.87 8.67 6 9.33" />
      <path d="M6 12L10 12" />
      <path d="M6.67 14.67L9.33 14.67" />
    </MarkerIconBase>
  );
}

/** Twin droplets — city map marker for water leakage reports. */
export function MapWaterIcon(props: CivicIconProps) {
  return (
    <MarkerIconBase {...props}>
      <path d="M4.67 10.87C6.13 10.87 7.33 9.65 7.33 8.17C7.33 7.39 6.95 6.66 6.19 6.04C5.43 5.42 4.86 4.5 4.67 3.53C4.47 4.5 3.91 5.43 3.14 6.04C2.37 6.65 2 7.4 2 8.17C2 9.65 3.2 10.87 4.67 10.87" />
      <path d="M8.37 4.4C8.83 3.67 9.16 2.86 9.33 2.01C9.67 3.68 10.67 5.28 12 6.35C13.33 7.41 14 8.68 14 10.01C14.01 11.9 12.88 13.6 11.14 14.33C9.4 15.05 7.39 14.66 6.06 13.33" />
    </MarkerIconBase>
  );
}

/** Storm cloud with rain — city map marker for drainage reports. */
export function MapDrainIcon(props: CivicIconProps) {
  return (
    <MarkerIconBase {...props}>
      <path d="M2.67 9.93C1.31 8.55 0.95 6.47 1.77 4.71C2.58 2.95 4.4 1.87 6.34 2.01C8.27 2.15 9.92 3.47 10.47 5.33L11.67 5.33C12.99 5.33 14.15 6.2 14.54 7.46C14.92 8.73 14.43 10.09 13.33 10.83" />
      <path d="M10.67 9.33L10.67 13.33" />
      <path d="M5.33 9.33L5.33 13.33" />
      <path d="M8 10.67L8 14.67" />
    </MarkerIconBase>
  );
}

/** Padlock — "Privacy-protected public coordinates" note in the city map. */
export function PrivacyLockIcon(props: CivicIconProps) {
  return (
    <MarkerIconBase {...props}>
      <path d="M3.33 7.33L12.67 7.33C13.4 7.33 14 7.93 14 8.67L14 13.33C14 14.07 13.4 14.67 12.67 14.67L3.33 14.67C2.6 14.67 2 14.07 2 13.33L2 8.67C2 7.93 2.6 7.33 3.33 7.33" />
      <path d="M4.67 7.33L4.67 4.67C4.67 2.83 6.16 1.33 8 1.33C9.84 1.33 11.33 2.83 11.33 4.67L11.33 7.33" />
    </MarkerIconBase>
  );
}

/** Eye — "Transparent Complaint Tracking" feature. */
export function EyeIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M1.72 10.29C1.65 10.1 1.65 9.9 1.72 9.71C3.1 6.36 6.37 4.17 10 4.17C13.63 4.17 16.9 6.36 18.28 9.71C18.35 9.9 18.35 10.1 18.28 10.29C16.9 13.64 13.63 15.83 10 15.83C6.37 15.83 3.1 13.64 1.72 10.29" />
      <path d="M7.5 10C7.5 11.38 8.62 12.5 10 12.5C11.38 12.5 12.5 11.38 12.5 10C12.5 8.62 11.38 7.5 10 7.5C8.62 7.5 7.5 8.62 7.5 10" />
    </StepIconBase>
  );
}

/** Paper plane — "Simple Issue Reporting" feature. */
export function SendIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M8.36 13.13C8.11 12.44 7.56 11.89 6.86 11.63L2.1 9.9C1.82 9.75 1.65 9.44 1.67 9.12C1.69 8.8 1.89 8.52 2.18 8.4L16.35 2.57C16.66 2.44 17.01 2.52 17.25 2.75C17.48 2.99 17.56 3.34 17.43 3.65L11.6 17.82C11.47 18.13 11.16 18.33 10.81 18.33C10.47 18.32 10.17 18.1 10.05 17.78L8.36 13.13" />
      <path d="M17.25 2.75L7.78 12.22" />
    </StepIconBase>
  );
}

/** Hands holding a heart — "Better Citizen Participation" feature. */
export function HandsHeartIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M16.18 12.01C17.5 10.69 18.33 9.58 18.33 7.92C18.33 6.02 17.16 4.32 15.39 3.64C13.62 2.96 11.61 3.44 10.34 4.85C10.15 5.03 9.85 5.03 9.66 4.85C8.39 3.44 6.38 2.96 4.61 3.64C2.84 4.32 1.67 6.02 1.67 7.92C1.67 9.83 2.92 11.25 4.17 12.5L8.78 16.97C9.09 17.3 9.52 17.49 9.97 17.5C10.42 17.51 10.86 17.33 11.18 17.01C11.51 16.68 11.7 16.23 11.69 15.76C11.69 15.29 11.51 14.84 11.17 14.51C11.61 15 12.28 15.2 12.92 15.04C13.55 14.88 14.05 14.39 14.2 13.75C14.36 13.12 14.16 12.45 13.67 12.01C14.01 12.34 14.46 12.53 14.93 12.53C15.4 12.53 15.85 12.34 16.18 12.01C16.83 11.36 16.83 10.31 16.18 9.65L14.61 8.09C14.23 7.71 13.72 7.5 13.19 7.5C12.66 7.5 12.15 7.71 11.77 8.09L10.34 9.51C9.69 10.16 8.64 10.16 7.99 9.51C7.34 8.86 7.34 7.81 7.99 7.15L10.34 4.85" />
    </StepIconBase>
  );
}

/** Stacked layers — "Organized Issue Management" feature. */
export function LayersIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M10.69 1.82C10.25 1.62 9.75 1.62 9.31 1.82L2.17 5.07C1.86 5.2 1.67 5.5 1.67 5.83C1.67 6.16 1.86 6.46 2.17 6.59L9.32 9.85C9.76 10.05 10.26 10.05 10.7 9.85L17.85 6.6C18.15 6.47 18.35 6.17 18.35 5.84C18.35 5.51 18.15 5.21 17.85 5.07L10.69 1.82" />
      <path d="M1.67 10C1.67 10.33 1.85 10.62 2.15 10.76L9.32 14.02C9.75 14.21 10.25 14.21 10.69 14.02L17.84 10.77C18.14 10.63 18.34 10.33 18.33 10" />
      <path d="M1.67 14.17C1.67 14.49 1.85 14.79 2.15 14.92L9.32 18.18C9.75 18.38 10.25 18.38 10.69 18.18L17.84 14.93C18.14 14.8 18.34 14.5 18.33 14.17" />
    </StepIconBase>
  );
}

/** Chat bubble — "Improved Communication" feature. */
export function ChatIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M18.33 14.17C18.33 15.09 17.59 15.83 16.67 15.83L5.69 15.83C5.25 15.83 4.82 16.01 4.51 16.32L2.68 18.16C2.51 18.33 2.25 18.38 2.03 18.28C1.81 18.19 1.67 17.98 1.67 17.74L1.67 4.17C1.67 3.25 2.41 2.5 3.33 2.5L16.67 2.5C17.59 2.5 18.33 3.25 18.33 4.17L18.33 14.17" />
    </StepIconBase>
  );
}

/** Balance scales — "Greater Public Accountability" feature. */
export function ScalesIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M10 2.5L10 17.5" />
      <path d="M15.83 6.67L18.33 13.33C16.85 14.44 14.81 14.44 13.33 13.33L15.83 6.67L15.83 5.83" />
      <path d="M2.5 5.83L3.33 5.83C5.66 5.83 7.95 5.26 10 4.17C12.05 5.26 14.34 5.83 16.67 5.83L17.5 5.83" />
      <path d="M4.17 6.67L6.67 13.33C5.19 14.44 3.15 14.44 1.67 13.33L4.17 6.67L4.17 5.83" />
      <path d="M5.83 17.5L14.17 17.5" />
    </StepIconBase>
  );
}

/** Plus in a circle — "Report an Issue" CTA button icon. */
export function PlusCircleIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M1.67 10C1.67 14.6 5.4 18.33 10 18.33C14.6 18.33 18.33 14.6 18.33 10C18.33 5.4 14.6 1.67 10 1.67C5.4 1.67 1.67 5.4 1.67 10" />
      <path d="M6.67 10L13.33 10" />
      <path d="M10 6.67L10 13.33" />
    </StepIconBase>
  );
}

/** Arrow right — "View All Reports" link in the recent reports header. */
export function ArrowRightIcon(props: CivicIconProps) {
  return (
    <MarkerIconBase {...props}>
      <path d="M3.33 8L12.67 8" />
      <path d="M8 3.33L12.67 8L8 12.67" />
    </MarkerIconBase>
  );
}

/** Globe — "CityFix on X" social link in the footer. */
export function GlobeIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M1.67 10C1.67 14.6 5.4 18.33 10 18.33C14.6 18.33 18.33 14.6 18.33 10C18.33 5.4 14.6 1.67 10 1.67C5.4 1.67 1.67 5.4 1.67 10" />
      <path d="M10 1.67C5.56 6.33 5.56 13.67 10 18.33C14.44 13.67 14.44 6.33 10 1.67" />
      <path d="M1.67 10L18.33 10" />
    </StepIconBase>
  );
}

/** Connected nodes — "CityFix Civic Updates" social link in the footer. */
export function ShareNodesIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M12.5 4.17C12.5 5.55 13.62 6.67 15 6.67C16.38 6.67 17.5 5.55 17.5 4.17C17.5 2.79 16.38 1.67 15 1.67C13.62 1.67 12.5 2.79 12.5 4.17" />
      <path d="M2.5 10C2.5 11.38 3.62 12.5 5 12.5C6.38 12.5 7.5 11.38 7.5 10C7.5 8.62 6.38 7.5 5 7.5C3.62 7.5 2.5 8.62 2.5 10" />
      <path d="M12.5 15.83C12.5 17.21 13.62 18.33 15 18.33C16.38 18.33 17.5 17.21 17.5 15.83C17.5 14.45 16.38 13.33 15 13.33C13.62 13.33 12.5 14.45 12.5 15.83" />
      <path d="M7.16 11.26L12.85 14.57" />
      <path d="M12.84 5.42L7.16 8.74" />
    </StepIconBase>
  );
}

/** Envelope — "Email CityFix" social link in the footer. */
export function MailIcon(props: CivicIconProps) {
  return (
    <StepIconBase {...props}>
      <path d="M18.33 5.83L10.84 10.61C10.32 10.91 9.68 10.91 9.17 10.61L1.67 5.83" />
      <path d="M3.33 3.33L16.67 3.33C17.59 3.33 18.33 4.08 18.33 5L18.33 15C18.33 15.92 17.59 16.67 16.67 16.67L3.33 16.67C2.41 16.67 1.67 15.92 1.67 15L1.67 5C1.67 4.08 2.41 3.33 3.33 3.33" />
    </StepIconBase>
  );
}
