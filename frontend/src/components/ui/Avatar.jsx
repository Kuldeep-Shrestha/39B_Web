import { useState } from "react";
import { uploadUrl } from "../../utils/urls";
const sizes = {
  sm: "h-8 w-8 text-sm",
  md: "h-12 w-12 text-lg",
  lg: "h-28 w-28 text-4xl",
};
export default function Avatar({ user, size = "md" }) {
  const [failedPath, setFailedPath] = useState(null);
  const showImage = user.avatar_path && failedPath !== user.avatar_path;
  const initials = user.name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  if (showImage) {
    return (
      <img
        src={uploadUrl(user.avatar_path)}
        alt={`${user.name} profile picture`}
        loading="lazy"
        decoding="async"
        onError={() => setFailedPath(user.avatar_path)}
        className={`shrink-0 rounded-full object-cover ${sizes[size]}`}
      />
    );
  }
  return (
    <div
      aria-label={`${user.name} profile picture`}
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-100
font-bold text-brand-700 ${sizes[size]}`}
    >
      {initials}
    </div>
  );
}
