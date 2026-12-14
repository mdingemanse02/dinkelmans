/**
 * @startingPoint section="Core" subtitle="Pill-knop in vijf varianten" viewport="700x220"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = oranje vlak, één per scherm */
  variant?: "primary" | "secondary" | "soft" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  /** Phosphor icon name, e.g. "plus" */
  icon?: string;
  iconRight?: string;
  block?: boolean;
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
