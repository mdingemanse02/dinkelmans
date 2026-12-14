export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Secondary line under the label */
  description?: string;
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;
