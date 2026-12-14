export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  icon?: string;
  /** Shows a remove (x) button when set */
  onRemove?: () => void;
  children?: React.ReactNode;
}
export declare function Tag(props: TagProps): JSX.Element;
