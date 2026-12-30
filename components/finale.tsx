import { EndCredits } from "@/components/end-credits";
import { EndingBars } from "@/components/ending-bars";
import { PostCredits } from "@/components/post-credits";
import { RollingCredits } from "@/components/rolling-credits";
import { ThanksForWatching } from "@/components/thanks-for-watching";

/**
 * The ending, below the two-column layout so the sticky title card lets go
 * here: the closing title card, the rolling credits, then the post-credits
 * scene (contact).
 */
export function Finale() {
  return (
    <footer>
      <RollingCredits card={<ThanksForWatching />}>
        <EndCredits />
      </RollingCredits>
      <PostCredits />
      <EndingBars />
    </footer>
  );
}
