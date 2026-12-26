import { FaStar } from "react-icons/fa";

export default function ReviewStars() {
  return (
    <span className="inline-flex gap-1 text-amber-400" aria-hidden="true">
      {[1, 2, 3, 4, 5].map(n => <FaStar key={n} size="1.2em" />)}
    </span>
  );
}
