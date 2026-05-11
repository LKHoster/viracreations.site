import { Star } from "lucide-react";

export const StarRating = ({ value, onChange, size = 20 }: { value: number; onChange?: (n: number) => void; size?: number }) => (
  <div className="inline-flex gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        onClick={() => onChange?.(n)}
        disabled={!onChange}
        className={`${onChange ? "cursor-pointer hover:scale-110" : "cursor-default"} transition`}
        aria-label={`${n} stars`}
      >
        <Star
          style={{ width: size, height: size }}
          className={n <= value ? "fill-primary text-primary" : "text-muted-foreground/40"}
        />
      </button>
    ))}
  </div>
);