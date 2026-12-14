/**
 * @startingPoint section="Brand" subtitle="Snelkoppeling-tegel voor het portal" viewport="700x200"
 */
export interface AppTileProps extends React.HTMLAttributes<HTMLElement> {
  /** Phosphor icon name (duotone) */
  icon: string;
  title: string;
  /** Usually the domain, e.g. "gmail.com" */
  subtitle?: string;
  tone?: "orange" | "sun" | "sky" | "mint" | "red" | "ink";
  href?: string;
  /** Replaces the corner arrow, e.g. <Badge tone="solid">3</Badge> */
  badge?: React.ReactNode;
}
export declare function AppTile(props: AppTileProps): JSX.Element;
