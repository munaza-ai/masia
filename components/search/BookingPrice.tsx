import { calculateProcessingFee } from "@/lib/affiliates";
import { formatPrice, cn } from "@/lib/utils";

export function BookingPrice({
  price,
  currency = "EUR",
  guests = 1,
  size = "lg",
  suffix,
  className,
}: {
  price: number;
  currency?: string;
  guests?: number;
  size?: "sm" | "lg";
  suffix?: string;
  className?: string;
}) {
  const fee = calculateProcessingFee(guests);
  const total = price + fee;

  return (
    <div className={className}>
      <p className={cn("font-bold text-primary", size === "lg" ? "text-2xl" : "text-xl")}>
        {formatPrice(total, currency, 2)}
        {suffix && <span className="ml-1 text-xs font-normal text-muted-foreground">{suffix}</span>}
      </p>
      <p className="text-[11px] text-muted-foreground">
        incl. {formatPrice(fee, currency, 2)} masia booking fee
        {guests > 1 ? ` (${guests} travelers)` : ""}
      </p>
    </div>
  );
}
