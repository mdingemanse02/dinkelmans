export interface DialogProps {
  open: boolean;
  title: string;
  onClose?: () => void;
  /** Buttons, right-aligned at the bottom */
  actions?: React.ReactNode;
  children?: React.ReactNode;
}
export declare function Dialog(props: DialogProps): JSX.Element | null;
