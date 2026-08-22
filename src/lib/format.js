export function joinTags(tags = []) {
  return tags.filter(Boolean).join(" · ");
}
