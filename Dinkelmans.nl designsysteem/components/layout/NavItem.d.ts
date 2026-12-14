export interface NavItemProps extends React.HTMLAttributes<HTMLElement> {
  icon?: string;
  active?: boolean;
  as?: "button" | "a";
  href?: string;
  children?: React.ReactNode;
}
export declare function NavItem(props: NavItemProps): JSX.Element;
