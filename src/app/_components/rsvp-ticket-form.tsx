"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { EVENT_DATA } from "@/lib/event-data";
import { buildPersonalizedPath } from "@/lib/guest";
import { getTierQuotas, saveRsvpSubmission } from "@/lib/rsvp-storage";
import {
  calculateOrderTotal,
  formatRupiah,
  generateTicketCode,
} from "@/lib/tickets";
import type {
  AttendanceStatus,
  PaymentMethod,
  RsvpSubmission,
  TicketTier,
} from "@/types/event";
import { useRsvpSubmissions } from "../_hooks/use-rsvp-state";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  TicketIcon,
} from "./icons";

interface RsvpFormLabels {
  attendanceLegend: string;
  attendingOption: string;
  attendingHint: string;
  notAttendingOption: string;
  notAttendingHint: string;
  guestDetailsLegend: string;
  nameLabel: string;
  nameHint: string;
  emailLabel: string;
  emailHint: string;
  phoneLabel: string;
  phoneHint: string;
  ticketLegend: string;
  quantityLabel: string;
  quantityHint: string;
  wishLabel: string;
  wishHint: string;
  paymentLegend: string;
  paymentNotice: string;
  summaryTitle: string;
  subtotalLabel: string;
  submitFree: string;
  submitPaid: string;
  submitDecline: string;
  processing: string;
  declineSuccessTitle: string;
  declineSuccessDesc: string;
  backToInvitation: string;
  remainingLabel: string;
  soldOut: string;
  freeLabel: string;
}

interface RsvpTicketFormProps {
  tiers: TicketTier[];
  initialGuestName: string | null;
  initialTierId: string | null;
  labels: RsvpFormLabels;
}

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethod;
  label: string;
  desc: string;
}> = [
  {
    id: "qris",
    label: "QRIS Instan",
    desc: "Scan dari aplikasi bank/e-wallet",
  },
  {
    id: "va_bca",
    label: "Virtual Account BCA",
    desc: "Verifikasi otomatis simulasi",
  },
  {
    id: "va_mandiri",
    label: "Virtual Account Mandiri",
    desc: "Kode bayar instan simulasi",
  },
  {
    id: "ewallet",
    label: "E-Wallet (GoPay / OVO)",
    desc: "Bayar cepat tanpa kartu",
  },
];

export function RsvpTicketForm({
  tiers,
  initialGuestName,
  initialTierId,
  labels,
}: RsvpTicketFormProps) {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const { submissions } = useRsvpSubmissions();
  const quotas = useMemo(
    () => getTierQuotas(tiers, submissions),
    [tiers, submissions]
  );

  const defaultTierId = useMemo(() => {
    if (initialTierId && tiers.some((tier) => tier.id === initialTierId)) {
      return initialTierId;
    }
    return tiers[1]?.id ?? tiers[0]?.id ?? "komunitas";
  }, [initialTierId, tiers]);

  const [status, setStatus] = useState<AttendanceStatus>("hadir");
  const [name, setName] = useState(initialGuestName ?? "");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [tierId, setTierId] = useState(defaultTierId);
  const [quantity, setQuantity] = useState(1);
  const [wish, setWish] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qris");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [declinedDone, setDeclinedDone] = useState(false);

  const selectedTier = tiers.find((t) => t.id === tierId) ?? tiers[0];
  const selectedQuota = quotas[selectedTier.id];
  const maxAllowedQty = Math.min(5, Math.max(0, selectedQuota?.remaining ?? 0));
  const clampedQty =
    status === "hadir"
      ? Math.max(1, Math.min(quantity, maxAllowedQty || 1))
      : 1;
  const totalAmount =
    status === "hadir"
      ? calculateOrderTotal(selectedTier.price, clampedQty)
      : 0;
  const requiresPayment = status === "hadir" && selectedTier.price > 0;
  const isSelectedSoldOut = status === "hadir" && maxAllowedQty === 0;

  const handleTierChange = (nextTierId: string): void => {
    setTierId(nextTierId);
    const nextRemaining = quotas[nextTierId]?.remaining ?? 5;
    if (nextRemaining > 0 && quantity > nextRemaining) {
      setQuantity(Math.min(5, nextRemaining));
    }
    setFormError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setFormError(null);

    const form = formRef.current;
    if (form && !form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(":invalid");
      firstInvalid?.focus();
      form.reportValidity();
      return;
    }

    if (name.trim().length < 2) {
      setFormError("Masukkan nama lengkap minimal 2 karakter.");
      return;
    }

    if (status === "hadir" && isSelectedSoldOut) {
      setFormError(
        "Kuota kategori tiket yang dipilih sudah habis. Silakan pilih kategori tiket lain."
      );
      return;
    }

    setIsSubmitting(true);

    const code = generateTicketCode();
    const submission: RsvpSubmission = {
      code,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      status,
      tierId: selectedTier.id,
      tierName: selectedTier.name,
      quantity: status === "hadir" ? clampedQty : 1,
      unitPrice: status === "hadir" ? selectedTier.price : 0,
      totalAmount,
      paymentMethod: requiresPayment ? paymentMethod : null,
      paymentStatus:
        status === "tidak_hadir"
          ? "tidak_perlu"
          : selectedTier.price > 0
            ? "lunas_simulasi"
            : "gratis",
      message: wish.trim(),
      createdAt: new Date().toISOString(),
    };

    saveRsvpSubmission(submission);

    window.setTimeout(() => {
      if (status === "tidak_hadir") {
        setIsSubmitting(false);
        setDeclinedDone(true);
        return;
      }
      router.push(`/tiket/${encodeURIComponent(code)}`);
    }, 350);
  };

  if (declinedDone) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto max-w-xl rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-10"
      >
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-secondary text-primary">
          <CheckCircleIcon className="size-8" />
        </div>
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
          {labels.declineSuccessTitle}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {labels.declineSuccessDesc}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={buildPersonalizedPath("/", initialGuestName)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-95"
          >
            <ArrowLeftIcon className="size-4" />
            <span>{labels.backToInvitation}</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className="grid grid-cols-1 gap-8 lg:grid-cols-12"
      aria-labelledby="rsvp-form-heading"
    >
      <div className="space-y-6 lg:col-span-8">
        {/* Step 1: Attendance */}
        <fieldset className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
          <legend className="px-2 text-sm font-bold tracking-wide text-primary uppercase">
            1. {labels.attendanceLegend}
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${
                status === "hadir"
                  ? "border-primary bg-secondary/70 ring-1 ring-primary"
                  : "border-border bg-background hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="attendance"
                value="hadir"
                checked={status === "hadir"}
                onChange={() => setStatus("hadir")}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block text-sm font-bold text-foreground">
                  {labels.attendingOption}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {labels.attendingHint}
                </span>
              </span>
            </label>

            <label
              className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all ${
                status === "tidak_hadir"
                  ? "border-primary bg-secondary/70 ring-1 ring-primary"
                  : "border-border bg-background hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name="attendance"
                value="tidak_hadir"
                checked={status === "tidak_hadir"}
                onChange={() => setStatus("tidak_hadir")}
                className="mt-1 size-4 accent-primary"
              />
              <span>
                <span className="block text-sm font-bold text-foreground">
                  {labels.notAttendingOption}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {labels.notAttendingHint}
                </span>
              </span>
            </label>
          </div>
        </fieldset>

        {/* Step 2: Guest details */}
        <fieldset className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
          <legend className="px-2 text-sm font-bold tracking-wide text-primary uppercase">
            2. {labels.guestDetailsLegend}
          </legend>
          <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="guest-name"
                className="block text-sm font-semibold text-foreground"
              >
                {labels.nameLabel} <span className="text-coral">*</span>
              </label>
              <p
                id="guest-name-hint"
                className="mt-0.5 mb-2 text-xs text-muted-foreground"
              >
                {labels.nameHint}
              </p>
              <input
                id="guest-name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                aria-describedby="guest-name-hint"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="field-input h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
              <p className="field-error mt-1.5 items-center gap-1 text-xs font-medium text-destructive">
                Masukkan nama lengkap minimal 2 karakter.
              </p>
            </div>

            <div>
              <label
                htmlFor="guest-email"
                className="block text-sm font-semibold text-foreground"
              >
                {labels.emailLabel} <span className="text-coral">*</span>
              </label>
              <p
                id="guest-email-hint"
                className="mt-0.5 mb-2 text-xs text-muted-foreground"
              >
                {labels.emailHint}
              </p>
              <input
                id="guest-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                aria-describedby="guest-email-hint"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="budi@domain.id"
                className="field-input h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
              <p className="field-error mt-1.5 items-center gap-1 text-xs font-medium text-destructive">
                Masukkan alamat email dengan format nama@domain.com.
              </p>
            </div>

            <div>
              <label
                htmlFor="guest-phone"
                className="block text-sm font-semibold text-foreground"
              >
                {labels.phoneLabel}{" "}
                {status === "hadir" && <span className="text-coral">*</span>}
              </label>
              <p
                id="guest-phone-hint"
                className="mt-0.5 mb-2 text-xs text-muted-foreground"
              >
                {labels.phoneHint}
              </p>
              <input
                id="guest-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                required={status === "hadir"}
                pattern="(\+62|0)[0-9\s\-]{8,15}"
                autoComplete="tel"
                aria-describedby="guest-phone-hint"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="081234567890"
                className="field-input h-12 w-full rounded-xl border border-input bg-background px-4 text-base text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
              <p className="field-error mt-1.5 items-center gap-1 text-xs font-medium text-destructive">
                Masukkan nomor WhatsApp Indonesia yang valid (misal
                081234567890).
              </p>
            </div>
          </div>
        </fieldset>

        {/* Step 3: Ticket tier & quantity */}
        {status === "hadir" && (
          <fieldset className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
            <legend className="px-2 text-sm font-bold tracking-wide text-primary uppercase">
              3. {labels.ticketLegend}
            </legend>

            <div className="mt-3 space-y-3">
              {tiers.map((tier) => {
                const q = quotas[tier.id];
                const remaining =
                  q?.remaining ?? tier.initialQuota - tier.bookedCount;
                const soldOut = q?.isSoldOut ?? remaining <= 0;
                const selected = tierId === tier.id;

                return (
                  <label
                    key={tier.id}
                    className={`flex cursor-pointer flex-col gap-2 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center sm:justify-between ${
                      soldOut
                        ? "cursor-not-allowed border-border bg-muted/50 opacity-65"
                        : selected
                          ? "border-primary bg-secondary/65 ring-1 ring-primary"
                          : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <span className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="ticketTier"
                        value={tier.id}
                        disabled={soldOut}
                        checked={selected}
                        onChange={() => handleTierChange(tier.id)}
                        className="mt-1 size-4 accent-primary"
                      />
                      <span>
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-foreground">
                            {tier.name}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                              soldOut
                                ? "bg-destructive/15 text-destructive"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {soldOut
                              ? labels.soldOut
                              : `${labels.remainingLabel} ${remaining}`}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {tier.description}
                        </span>
                      </span>
                    </span>

                    <span className="pl-7 font-mono text-base font-extrabold text-primary tabular-nums sm:pl-0 sm:text-right">
                      {formatRupiah(tier.price, labels.freeLabel)}
                    </span>
                  </label>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <label
                  htmlFor="ticket-qty"
                  className="block text-sm font-semibold text-foreground"
                >
                  {labels.quantityLabel}
                </label>
                <p className="text-xs text-muted-foreground">
                  {labels.quantityHint}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-background p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  disabled={clampedQty <= 1}
                  aria-label="Kurangi jumlah tiket"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-lg font-bold text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  −
                </button>
                <input
                  id="ticket-qty"
                  name="quantity"
                  type="text"
                  inputMode="numeric"
                  readOnly
                  value={clampedQty}
                  aria-live="polite"
                  className="w-12 bg-transparent text-center font-mono text-base font-bold text-foreground tabular-nums outline-none"
                />
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(Math.max(1, maxAllowedQty), prev + 1)
                    )
                  }
                  disabled={clampedQty >= maxAllowedQty}
                  aria-label="Tambah jumlah tiket"
                  className="flex size-10 cursor-pointer items-center justify-center rounded-lg text-lg font-bold text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  +
                </button>
              </div>
            </div>
          </fieldset>
        )}

        {/* Step 4: Simulated payment for paid tier */}
        {requiresPayment && (
          <fieldset className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
            <legend className="px-2 text-sm font-bold tracking-wide text-primary uppercase">
              4. {labels.paymentLegend}
            </legend>
            <p className="mt-2 flex items-start gap-2 rounded-xl bg-accent px-3.5 py-2.5 text-xs font-medium text-accent-foreground">
              <ShieldCheckIcon className="mt-0.5 size-4 shrink-0" />
              <span>{labels.paymentNotice}</span>
            </p>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition-all ${
                    paymentMethod === opt.id
                      ? "border-coral bg-accent/60 ring-1 ring-coral"
                      : "border-border bg-background hover:border-coral/50"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={opt.id}
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="mt-1 size-4 accent-coral"
                  />
                  <span>
                    <span className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                      <CreditCardIcon className="size-3.5 text-coral" />
                      <span>{opt.label}</span>
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {opt.desc}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {/* Wish / Note */}
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-7">
          <label
            htmlFor="guest-wish"
            className="block text-sm font-semibold text-foreground"
          >
            {labels.wishLabel}
          </label>
          <p
            id="guest-wish-hint"
            className="mt-0.5 mb-2 text-xs text-muted-foreground"
          >
            {labels.wishHint}
          </p>
          <textarea
            id="guest-wish"
            name="wish"
            rows={3}
            maxLength={320}
            aria-describedby="guest-wish-hint"
            value={wish}
            onChange={(e) => setWish(e.target.value)}
            placeholder="Tulis harapan atau sapaan singkat Anda untuk komunitas..."
            className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-base text-foreground outline-none transition-colors focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
        </div>
      </div>

      {/* Summary sidebar */}
      <aside className="lg:col-span-4">
        <div className="sticky top-24 rounded-3xl border border-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-primary uppercase">
            <TicketIcon className="size-4" />
            <span>{labels.summaryTitle}</span>
          </div>

          <div className="mt-4 space-y-3 border-b border-border pb-4 text-sm">
            <div>
              <p className="font-bold text-foreground">{EVENT_DATA.name}</p>
              <p className="text-xs text-muted-foreground">
                {EVENT_DATA.dateDisplay}
              </p>
              <p className="text-xs text-muted-foreground">
                {EVENT_DATA.venue.name}
              </p>
            </div>

            {status === "hadir" ? (
              <div className="space-y-1.5 rounded-xl bg-muted/60 p-3.5 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Kategori</span>
                  <span className="font-semibold text-foreground">
                    {selectedTier.name}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Jumlah</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {clampedQty} tiket
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Harga satuan</span>
                  <span className="font-semibold text-foreground tabular-nums">
                    {formatRupiah(selectedTier.price, labels.freeLabel)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-xl bg-muted/60 p-3.5 text-xs text-muted-foreground">
                Konfirmasi ketidakhadiran — ucapan Anda tetap tercatat di daftar
                doa peserta.
              </div>
            )}
          </div>

          <div className="mt-4 flex items-baseline justify-between gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              {labels.subtotalLabel}
            </span>
            <span className="font-mono text-2xl font-extrabold text-primary tabular-nums">
              {formatRupiah(totalAmount, labels.freeLabel)}
            </span>
          </div>

          {formError && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
            >
              {formError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-coral px-5 text-sm font-bold text-coral-foreground shadow-xs transition-all hover:opacity-95 disabled:cursor-wait disabled:opacity-70"
          >
            <span>
              {isSubmitting
                ? labels.processing
                : status === "tidak_hadir"
                  ? labels.submitDecline
                  : requiresPayment
                    ? labels.submitPaid
                    : labels.submitFree}
            </span>
            {!isSubmitting && <ArrowRightIcon className="size-4" />}
          </button>
        </div>
      </aside>
    </form>
  );
}
