import { getArtworkDefinition, type ArtworkCategory } from "../../artwork";

export function ArtworkThumbnail({ category, entryId, wide = false }: {
  category: ArtworkCategory;
  entryId: string;
  wide?: boolean;
}) {
  const { image } = getArtworkDefinition({ category, id: entryId, title: "" });
  return <img
    className={wide ? "artwork-thumbnail artwork-thumbnail--wide" : "artwork-thumbnail"}
    src={image}
    alt=""
    loading="lazy"
    decoding="async"
    width={wide ? 640 : 80}
    height={wide ? 180 : 80}
  />;
}
