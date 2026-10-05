import type { ComponentProps } from "react";
import { buttonClassName, type ButtonVariant } from "./buttonStyles";

type ButtonProps = Omit<ComponentProps<"button">, "className"> & {
  variant?: ButtonVariant;
};

export function Button({ variant = "primary", ...props }: ButtonProps) {
  return (
    <button type="button" className={buttonClassName(variant)} {...props} />
  );
}
