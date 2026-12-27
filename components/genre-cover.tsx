import { ViewTransition } from "react";
import { isIconName, PixelIcon, type IconName } from "@/components/pixel-icon";
import type { Review } from "@/lib/microcms";

const GENRES: Record<string, { color: string; icon: IconName }> = {
  game: { color: "bg-game", icon: "gamepad" },
  movie: { color: "bg-movie", icon: "clapperboard" },
  music: { color: "bg-music", icon: "music" },
};

type Props = {
  review: Review;
  className: string;
  iconClassName: string;
};

export function GenreCover({ review, className, iconClassName }: Props) {
  const genre = GENRES[review.genre.id] ?? GENRES.game;
  const icon = review.icon?.[0];

  return (
    <ViewTransition name={`review-cover-${review.id}`} share="cover" default="none">
      <span className={`flex items-center justify-center text-white ${genre.color} ${className}`}>
        <ViewTransition name={`review-icon-${review.id}`} share="cover" default="none">
          <PixelIcon name={isIconName(icon) ? icon : genre.icon} className={iconClassName} />
        </ViewTransition>
      </span>
    </ViewTransition>
  );
}
