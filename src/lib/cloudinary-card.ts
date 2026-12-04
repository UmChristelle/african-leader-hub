const PORTRAIT_WIDTH = 720;

function isCloudinaryTransform(segment: string): boolean {
  if (/^v\d+$/.test(segment)) return false;
  return segment.includes(",") || /^(c|g|w|h|ar|f|q|e|fl|dpr|b|bo|co|l|o|r|t|a|d|x|y|z)_/.test(segment);
}

function withCloudinaryTransform(storedUrl: string, transform: string): string {
  const trimmed = storedUrl.trim();
  if (!trimmed) return storedUrl;
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return storedUrl;
  }
  if (parsed.hostname !== "res.cloudinary.com") return storedUrl;
  const parts = parsed.pathname.split("/").filter(Boolean);
  const uploadAt = parts.findIndex((part, index) => part === "upload" && index >= 2);
  if (uploadAt < 0) return storedUrl;
  const tail: string[] = [];
  let skippingTransforms = true;
  for (const segment of parts.slice(uploadAt + 1)) {
    if (skippingTransforms && isCloudinaryTransform(segment)) continue;
    skippingTransforms = false;
    tail.push(segment);
  }
  if (!tail.length) return storedUrl;
  parsed.pathname = `/${[...parts.slice(0, uploadAt + 1), transform, ...tail].join("/")}`;
  return parsed.toString();
}

/** Full photo for the sharp layer. No crop, so heads stay in the frame. */
export function cloudinaryFullUrl(storedUrl: string, width = PORTRAIT_WIDTH): string {
  return withCloudinaryTransform(storedUrl, `c_limit,w_${width},f_auto,q_auto`);
}

/** Face-centered crop used only behind the sharp photo. Non-Cloudinary URLs are unchanged. */
export function cloudinaryCardUrl(storedUrl: string, width = PORTRAIT_WIDTH): string {
  return withCloudinaryTransform(storedUrl, `c_fill,g_face,ar_4:5,w_${width},f_auto,q_auto`);
}
