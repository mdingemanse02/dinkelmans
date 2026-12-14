/**
 * @startingPoint section="Layout" subtitle="Kaart in vier varianten" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  as?: keyof JSX.IntrinsicElements;
  /** default = wit met rand; soft = oranje tint; sunken = grijs vlak; brand = vol oranje */
  variant?: "default" | "soft" | "sunken" | "brand";
  /** Hover lift + pointer */
  interactive?: boolean;
  children?: React.ReactNode;
}
export declare function Card(props: CardProps): JSX.Element;
