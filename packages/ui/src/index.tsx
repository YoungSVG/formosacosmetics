import { ReactNode } from "react";

type ButtonProps = { children?: ReactNode; onClick?: () => void };

export function Button({ children, onClick }: ButtonProps) {
  return <button onClick={onClick} style={{ padding: 8, borderRadius: 12 }}>{children}</button>;
}
