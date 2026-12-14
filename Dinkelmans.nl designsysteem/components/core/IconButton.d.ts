export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Phosphor icon name */
  icon: string;
  /** Accessible label (also the native title) */
  label: string;
  variant?: "ghost" | "secondary" | "primary";
  size?: "sm" | "md";
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
