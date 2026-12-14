export interface ToastProps {
  tone?: "neutral" | "success" | "danger";
  icon?: string;
  title?: string;
  message?: string;
  onClose?: () => void;
  className?: string;
}
export declare function Toast(props: ToastProps): JSX.Element;
