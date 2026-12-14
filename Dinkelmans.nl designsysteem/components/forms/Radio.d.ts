export interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Secondary line under the label */
  description?: string;
}
export declare function Radio(props: RadioProps): JSX.Element;
