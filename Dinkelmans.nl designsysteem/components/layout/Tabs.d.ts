export interface TabsProps {
  items: Array<{ id: string; label: string; icon?: string }>;
  value: string;
  onChange?: (id: string) => void;
  className?: string;
}
export declare function Tabs(props: TabsProps): JSX.Element;
