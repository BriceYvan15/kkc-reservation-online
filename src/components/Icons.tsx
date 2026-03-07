import React from 'react';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  FingerPrintIcon,
  EnvelopeIcon,
  MapPinIcon,
  Bars3Icon,
  ChatBubbleLeftRightIcon,
  PaperAirplaneIcon,
  ServerStackIcon,
  ShieldCheckIcon,
  DevicePhoneMobileIcon,
  TicketIcon,
  TruckIcon,
  UsersIcon,
  XMarkIcon,
  ScaleIcon,
  SignalIcon,
  ArrowsRightLeftIcon,
  QrCodeIcon,
  PhoneIcon,
} from '@heroicons/react/24/outline';

// Heroicons don't have a `size` prop — this wrapper adds it via style
interface IconProps { size?: number; className?: string; }

const wrap = (Hero: React.FC<{ className?: string }>) =>
  ({ size = 24, className = '' }: IconProps) => (
    <Hero style={{ width: size, height: size, flexShrink: 0 } as React.CSSProperties} className={className} />
  );

export const IconArrowDown    = wrap(ArrowDownIcon);
export const IconArrowRight   = wrap(ArrowRightIcon);
export const IconCheck        = wrap(CheckIcon);
export const IconDownload     = wrap(ArrowDownTrayIcon);
export const IconEye          = wrap(EyeIcon);
export const IconFingerprint  = wrap(FingerPrintIcon);
export const IconMail         = wrap(EnvelopeIcon);
export const IconMapPin       = wrap(MapPinIcon);
export const IconMenu         = wrap(Bars3Icon);
export const IconMessageSquare = wrap(ChatBubbleLeftRightIcon);
export const IconSend         = wrap(PaperAirplaneIcon);
export const IconServer       = wrap(ServerStackIcon);
export const IconShield       = wrap(ShieldCheckIcon);
export const IconSmartphone   = wrap(DevicePhoneMobileIcon);
export const IconTicket       = wrap(TicketIcon);
export const IconTruck        = wrap(TruckIcon);
export const IconUsers        = wrap(UsersIcon);
export const IconX            = wrap(XMarkIcon);
export const IconScale        = wrap(ScaleIcon);
export const IconRadio        = wrap(SignalIcon);
export const IconRoute        = wrap(ArrowsRightLeftIcon);
export const IconScanLine     = wrap(QrCodeIcon);
export const IconPhone        = wrap(PhoneIcon);

// Icons with no direct Heroicons equivalent — custom SVGs
export const IconBus: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 6v6M16 6v6" /><rect x="4" y="3" width="16" height="14" rx="2" /><path d="M4 11h16M8 21h2M14 21h2M6 17h12" />
  </svg>
);

export const IconNavigation2: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="12 2 19 21 12 17 5 21 12 2" />
  </svg>
);

export const IconPackage: React.FC<IconProps> = ({ size = 24, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m16.5 9.4-9-5.19" /><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" x2="12" y1="22.08" y2="12" />
  </svg>
);
