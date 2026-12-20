export const isBlobImageUrl = (value: string) => {
  if (value.length > 500) return false;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      /^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(url.hostname) &&
      !url.username &&
      !url.password &&
      !url.port &&
      !url.search &&
      !url.hash &&
      /^\/images\/(?:logo_)?[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.(?:jpe?g|png|webp|gif)$/i.test(
        url.pathname,
      )
    );
  } catch {
    return false;
  }
};

export const isFoodBlobImageUrl = (value: string) =>
  isBlobImageUrl(value) &&
  !new URL(value).pathname.split("/").at(-1)?.startsWith("logo_");
