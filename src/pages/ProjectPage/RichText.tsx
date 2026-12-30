export interface RichTextProps {
  /** Plain text. Wrap a phrase in **double asterisks** to make it bold. */
  text: string;
}

interface Segment {
  text: string;
  bold: boolean;
  /** Character offset in `text`, used as a stable key. */
  offset: number;
}

const BOLD = /\*\*(.+?)\*\*/g;

const toSegments = (text: string): Segment[] => {
  const segments: Segment[] = [];
  let last = 0;
  for (const match of text.matchAll(BOLD)) {
    if (match.index > last) {
      segments.push({
        text: text.slice(last, match.index),
        bold: false,
        offset: last,
      });
    }
    segments.push({ text: match[1], bold: true, offset: match.index });
    last = match.index + match[0].length;
  }
  if (last < text.length) {
    segments.push({ text: text.slice(last), bold: false, offset: last });
  }
  return segments;
};

export const RichText = ({ text }: RichTextProps) => (
  <>
    {toSegments(text).map((segment) =>
      segment.bold ? (
        <strong key={segment.offset} className="font-bold text-ink">
          {segment.text}
        </strong>
      ) : (
        <span key={segment.offset}>{segment.text}</span>
      ),
    )}
  </>
);
