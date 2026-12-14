export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Secondary line under the label */
  description?: string;
}
export declare function Switch(props: SwitchProps): JSX.Element;
