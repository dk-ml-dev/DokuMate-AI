import { ReactNode } from "react";

type Props = {
  label: string;
  children: ReactNode;
};

export default function Tab({ children }: Props) {
  return <>{children}</>;
}
