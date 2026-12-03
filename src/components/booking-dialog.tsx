"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { passesSeed } from "@/lib/data";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4EDE0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#06123A]";

const WHATSAPP_BOOKING_URL =
  "https://chat.whatsapp.com/LOrXzLj3RFJCDp4ZG6ovFa?s=qt&p=i&iam=2";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialPass: string;
  onSelectPass?: (id: string) => void;
};

async function copyText(text: string) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to the legacy copy path
  }
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export default function BookingDialog({
  open,
  onOpenChange,
  initialPass,
  onSelectPass,
}: Props) {
  const [selectedPass, setSelectedPass] = useState(initialPass);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!open) return;
    setSelectedPass(initialPass);
  }, [open, initialPass]);

  const activePass =
    passesSeed.find((p) => p.id === selectedPass) || passesSeed[1];

  const choosePass = (id: string) => {
    setSelectedPass(id);
    onSelectPass?.(id);
  };

  const message =
    `Hello Galaxia i-Fest team! I would like to book a ${activePass.name} pass. ` +
    `Quantity: ${qty}. Please share the next steps to confirm my booking.`;

  const handleBook = () => {
    window.open(WHATSAPP_BOOKING_URL, "_blank", "noopener,noreferrer");
    void copyText(message);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] overflow-y-auto rounded-2xl sm:max-w-xl md:max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-bold text-[var(--text-strong)]">
            Reserve your pass
          </DialogTitle>
          <div className="type-small">
            Choose a pass, then continue to our WhatsApp group to confirm.
          </div>
        </DialogHeader>

        {/* Tier select */}
        <div className="grid grid-cols-1 gap-2 py-2 sm:grid-cols-3">
          {passesSeed.map((p) => (
            <button
              key={p.id}
              onClick={() => choosePass(p.id)}
              className={`rounded-lg border p-3 text-left transition-colors ${focusRing} ${
                selectedPass === p.id
                  ? "border-[#F4EDE0] bg-[#F4EDE0] text-[#050816]"
                  : "border-white/10 bg-white/[0.04] text-[var(--text-strong)] hover:border-white/25"
              }`}
            >
              <div
                className={`text-[13px] font-medium ${
                  selectedPass === p.id
                    ? "text-[#050816]"
                    : "text-[var(--text-strong)]"
                }`}
              >
                {p.name}
              </div>
              <div
                className={`mt-1 text-[12px] leading-snug ${
                  selectedPass === p.id
                    ? "text-[#050816]/70"
                    : "text-[var(--text-muted)]"
                }`}
              >
                {p.description}
              </div>
            </button>
          ))}
        </div>

        {/* Quantity */}
        <div className="flex flex-wrap items-center gap-3 py-2">
          <span className="text-sm text-[var(--text-body)]">Quantity (1–6)</span>
          <div className="ml-auto flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full sm:h-9 sm:w-9"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </Button>
            <span className="w-8 text-center font-display text-base font-bold">
              {qty}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full sm:h-9 sm:w-9"
              onClick={() => setQty((q) => Math.min(6, q + 1))}
            >
              +
            </Button>
          </div>
        </div>

        {/* Summary / message preview */}
        <div className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--text-body)]">
              {activePass.name} × {qty}
            </span>
            <span className="font-medium text-[var(--text-strong)]">
              Qty {qty}
            </span>
          </div>
          <p className="text-[13px] leading-relaxed text-[var(--text-muted)]">
            {message}
          </p>
        </div>

        <Button
          variant="galaxy"
          size="lg"
          className="w-full"
          onClick={handleBook}
        >
          <MessageCircle className="h-4 w-4" /> Book now on WhatsApp
        </Button>
        <button
          type="button"
          onClick={() => void copyText(message)}
          className={`mx-auto text-center text-[13px] text-[var(--text-muted)] underline-offset-4 hover:text-[var(--text-strong)] hover:underline ${focusRing}`}
        >
          Copy booking message
        </button>
        <div className="text-center text-[13px] text-[var(--text-muted)]">
          You&apos;ll join our WhatsApp group. Your booking message is copied to
          the clipboard — paste it in the group to confirm.
        </div>
      </DialogContent>
    </Dialog>
  );
}
