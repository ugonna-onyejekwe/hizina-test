import { Clock, Flag, Mail } from "lucide-react";

import { SUPPORT_EMAIL } from "@/lib/constants";
import { CopyEmailButton } from "./copy-email-button";

function InfoIcon({ children }: { children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#a855f7]"
    >
      {children}
    </span>
  );
}

export function SupportInfo() {
  return (
    <dl className="space-y-6 text-sm flex-1">
      <div className="flex gap-3">
        <InfoIcon>
          <Mail className="size-4" />
        </InfoIcon>
        <div>
          <dt className="font-medium text-white">Email us</dt>
          <dd className="mt-1 flex items-center gap-1">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-zinc-400 transition-colors hover:text-white"
            >
              {SUPPORT_EMAIL}
            </a>
            <CopyEmailButton email={SUPPORT_EMAIL} />
          </dd>
        </div>
      </div>

      <div className="flex gap-3">
        <InfoIcon>
          <Clock className="size-4" />
        </InfoIcon>
        <div>
          <dt className="font-medium text-white">Response time</dt>
          <dd className="mt-1 leading-relaxed text-zinc-400">
            We reply within 24 hours, any day of the week.
          </dd>
        </div>
      </div>

      <div className="flex gap-3">
        <InfoIcon>
          <Flag className="size-4" />
        </InfoIcon>
        <div>
          <dt className="font-medium text-white">Reporting something?</dt>
          <dd className="mt-1 leading-relaxed text-zinc-400">
            Include the username or a link to the content in your message. We
            review reports first.
          </dd>
        </div>
      </div>
    </dl>
  );
}
