/**
 * @startingPoint section="Brand" subtitle="Woordmerk en d.-beeldmerk" viewport="700x200"
 */
export interface WordmarkProps {
  /** Font size in px (full) or box size in px (mark) */
  size?: number;
  /** full = "dinkelmans.nl"; mark = oranje "d." blokje */
  variant?: "full" | "mark";
  /** White letters for dark or orange grounds */
  inverse?: boolean;
  className?: string;
}
export declare function Wordmark(props: WordmarkProps): JSX.Element;
