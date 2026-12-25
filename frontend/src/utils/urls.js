export function uploadUrl(path) {
  return `${import.meta.env.VITE_UPLOADS_URL}/${path}`;
}
