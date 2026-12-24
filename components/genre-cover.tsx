import { isIconName, PixelIcon, type IconName } from "@/components/pixel-icon";

const GENRES: Record<string, { color: string; icon: IconName }> = {
  game: { color: "bg-game", icon: "gamepad" },
  movie: { color: "bg-movie", icon: "clapperboard" },
  music: { color: "bg-music", icon: "music" },
};

type Props = {
  genreId: string;
  icon?: string;
  className: string;
  iconClassName: string;
};

export function GenreCover({ genreId, icon, className, iconClassName }: Props) {
  const genre = GENRES[genreId] ?? GENRES.game;

  return (
    <span className={`flex items-center justify-center text-white ${genre.color} ${className}`}>
      <PixelIcon name={isIconName(icon) ? icon : genre.icon} className={iconClassName} />
    </span>
  );
}
