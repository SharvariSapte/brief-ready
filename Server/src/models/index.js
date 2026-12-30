export function canApprove(brief, review) {
  if (review.answers.some((a) => a.intentText?.trim())) return false; // needs a new version
  const byKey = new Map(review.answers.map((a) => [a.itemKey, a]));
  return brief.items
    .filter((i) => i.mandatory && i.category !== "confirmed")
    .every((i) => {
      const a = byKey.get(i.key);
      return Boolean(a?.selectedOptions?.length || a?.answerText?.trim());
    });
}