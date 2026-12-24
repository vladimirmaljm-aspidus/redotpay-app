"use client";

import {
  ChevronRight,
  Copy,
  Star,
  Lock,
  Nfc,
  Share,
  Info,
  Sparkles,
  Settings,
  Ticket as TicketIcon,
  UserPlus,
} from "lucide-react";
import { useRdp } from "@/lib/redotpay/store";
import { AvatarLion } from "../brand";

/* ============================================================
   Profile screen — 1:1 with the real app: avatar + UID + KYC
   badges, Referral banner, and the settings menu rows.
   ============================================================ */
export function ProfileScreen() {
  const data = useRdp((s) => s.data);
  const copy = useRdp((s) => s.copy);
  const openScreen = useRdp((s) => s.openScreen);

  if (!data) return null;
  const { profile } = data;

  const copyUid = () => copy(profile.uid, "UID");

  return (
    <div className="rdp-screen-in rdp-page flex min-h-full flex-col">
      {/* ---------- Header: back | AI + settings ---------- */}
      <header className="safe-top sticky top-0 z-30 rdp-header">
        <div className="relative flex h-[52px] items-center px-4">
          <button
            onClick={() => useRdp.getState().closeScreen()}
            aria-label="Back"
            className="flex h-10 w-10 items-center justify-center rounded-full active:bg-[var(--rdp-divider)]"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" stroke="var(--rdp-text)" strokeWidth={2} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              aria-label="AI assistant"
              onClick={() => openScreen("under-review")}
              className="rdp-circle flex h-9 w-9 items-center justify-center active:opacity-70"
            >
              <Sparkles className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </button>
            <button
              aria-label="Settings"
              onClick={() => openScreen("under-review")}
              className="rdp-circle flex h-9 w-9 items-center justify-center active:opacity-70"
            >
              <Settings className="h-[17px] w-[17px] text-[var(--rdp-text)]" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 px-4 pb-16">
        {/* ---------- User block ---------- */}
        <section className="flex items-start gap-4 pt-2">
          <div className="relative shrink-0">
            <AvatarLion size={72} />
            {/* UAE flag badge */}
            <span className="absolute -bottom-0.5 -right-0.5 h-[22px] w-[22px] overflow-hidden rounded-full border-[2.5px] border-[var(--rdp-bg)]">
              <span
                className="block h-full w-full"
                style={{
                  background:
                    "linear-gradient(to right, #C8102E 0%, #C8102E 28%, transparent 28%), linear-gradient(to bottom, #007A3D 0%, #007A3D 33.3%, #FFFFFF 33.3%, #FFFFFF 66.6%, #000000 66.6%, #000000 100%)",
                }}
              />
            </span>
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="truncate text-[19px] font-bold text-[var(--rdp-text)]">
              {profile.email}
            </p>
            <button
              onClick={copyUid}
              className="mt-1 flex w-full items-center gap-1.5 active:opacity-70"
              aria-label="Copy UID"
            >
              <span className="flex items-center gap-1.5">
                <span className="text-[13.5px] text-[var(--rdp-text-2)]">
                  UID: {profile.uid}
                </span>
                <Copy className="h-3.5 w-3.5 text-[var(--rdp-text)]" strokeWidth={2} />
              </span>
              <ChevronRight className="ml-auto h-4 w-4 text-[var(--rdp-text-2)]" strokeWidth={2} />
            </button>
            <div className="mt-2 flex gap-2">
              {profile.kyc.map((b) => (
                <span
                  key={b}
                  className="rounded-[8px] bg-[#0E3B2E] px-2.5 py-1 text-[12px] font-semibold text-[#2BD9A0]"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Referral banner ---------- */}
        <section className="rdp-promo-gradient mt-6 flex items-center gap-3.5 rounded-[22px] p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black/70">
            <UserPlus className="h-5 w-5 text-white" strokeWidth={2} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[16px] font-bold text-white">Referral</p>
            <p className="mt-0.5 truncate text-[12.5px] text-white/75">
              Earn up to 40% commission!
            </p>
          </div>
          <button
            onClick={() => openScreen("invite")}
            className="shrink-0 rounded-full px-3.5 py-2.5 text-[13px] font-bold text-white active:opacity-85"
            style={{
              background: "linear-gradient(100deg, #F5347F 0%, #FF4D9A 100%)",
            }}
          >
            Invite now
          </button>
        </section>

        {/* ---------- Menu rows ---------- */}
        <nav className="mt-4">
          <ProfileRow
            icon={
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full border-[1.6px] border-current">
                <Star className="h-[12px] w-[12px]" strokeWidth={2} />
              </span>
            }
            label="Points"
            right={
              <span className="text-[15px] font-semibold text-[var(--rdp-text)]">
                {profile.points.toFixed(2)}
              </span>
            }
            onClick={() => openScreen("invite")}
          />
          <ProfileRow
            icon={<Lock className="h-[21px] w-[21px]" strokeWidth={1.8} />}
            label="Security"
            right={
              <span className="flex items-end gap-[3px]" aria-hidden="true">
                <span className="h-[15px] w-[5px] rounded-full bg-[#F5A623]" />
                <span className="h-[15px] w-[5px] rounded-full bg-[#F5A623]" />
                <span className="h-[15px] w-[5px] rounded-full bg-[#F5A623]" />
                <span className="h-[15px] w-[5px] rounded-full bg-[var(--rdp-text-3)]" />
              </span>
            }
            onClick={() => openScreen("under-review")}
          />
          <ProfileRow
            icon={<TicketIcon className="h-[21px] w-[21px]" strokeWidth={1.8} />}
            label="Tickets"
            right={
              <ChevronRight
                className="h-4 w-4 text-[var(--rdp-text-2)]"
                strokeWidth={2}
              />
            }
            onClick={() => openScreen("tickets")}
          />
          <ProfileRow
            icon={<Nfc className="h-[22px] w-[22px]" strokeWidth={1.8} />}
            label="Payment settings"
            onClick={() => openScreen("under-review")}
          />
          <ProfileRow
            icon={
              <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.7a8.5 8.5 0 1 1 16.1-3.8Z" />
                <circle cx="8.5" cy="11.5" r="0.6" fill="currentColor" />
                <circle cx="12" cy="11.5" r="0.6" fill="currentColor" />
                <circle cx="15.5" cy="11.5" r="0.6" fill="currentColor" />
              </svg>
            }
            label="Community"
            onClick={() => openScreen("under-review")}
          />
          <ProfileRow
            icon={<Share className="h-[21px] w-[21px]" strokeWidth={1.8} />}
            label="Share"
            onClick={() => openScreen("invite")}
          />
          <ProfileRow
            icon={<Info className="h-[21px] w-[21px]" strokeWidth={1.8} />}
            label="About us"
            right={
              <span className="flex items-center gap-2">
                <span className="h-[7px] w-[7px] rounded-full bg-[#EB0028]" />
                <span className="text-[13.5px] text-[var(--rdp-text-2)]">
                  {profile.appVersion}
                </span>
              </span>
            }
            onClick={() => openScreen("under-review")}
          />
        </nav>
      </div>
    </div>
  );
}

/* ---------- Menu row ---------- */
function ProfileRow({
  icon,
  label,
  right,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  right?: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-4 border-b border-[var(--rdp-border)] py-[17px] text-left last:border-b-0 active:opacity-70"
    >
      <span className="flex h-6 w-6 items-center justify-center text-[var(--rdp-text)]">
        {icon}
      </span>
      <span className="flex-1 text-[15.5px] font-semibold text-[var(--rdp-text)]">
        {label}
      </span>
      {right}
      <ChevronRight className="h-[18px] w-[18px] text-[var(--rdp-text-2)]" strokeWidth={2} />
    </button>
  );
}
