import { ReactNode } from "react";

function Content({ children }: { children: ReactNode }) {
  return <p className="w-full max-md:text-xs text-gray-200">{children}</p>;
}

export default Content;
