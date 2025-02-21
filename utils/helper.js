export function formatPurpose(purpose) {
  return purpose
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function titleFormatter(title) {
  const isTitleAbove30 = title.length > 30;
  const titleString = title.length > 30 ? title.substring(0, 30) : title;

  const words = titleString.split(" ");
  let capitalized = words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

  if (isTitleAbove30) {
    capitalized = capitalized + "...";
  }

  return capitalized;
}
