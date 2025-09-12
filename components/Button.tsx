import type { ComponentChildren } from "preact";

export interface ButtonProps {
  id?: string;
  type?: "submit" | "reset" | "button";
  onClick?: () => void;
  children?: ComponentChildren;
  disabled?: boolean;
}

export function Button(props: ButtonProps = { type: "button" }) {
  return (
    <button
      {...props}
      tabindex={0}
      class="px-2 py-8 border-amber-200 border-2 rounded-sm bg-white focus:bg-gray-50 hover:bg-gray-50 transition-colors w-full grid justify-center items-center justify-items-center hover:cursor-pointer"
    />
  );
}
