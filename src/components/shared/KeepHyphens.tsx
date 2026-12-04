/** Text whose hyphenated words, such as "Pre-Commissioning", never break across two lines. */
export function KeepHyphens({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, index) =>
    index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part,
  );
}
