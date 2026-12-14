export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Replaces the hint and turns the border red */
  error?: string;
  /** Leading Phosphor icon */
  icon?: string;
}
export declare function Input(props: InputProps): JSX.Element;
