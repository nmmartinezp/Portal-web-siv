import { ReactNode } from "react";

function Footer({ children }: { children: ReactNode }) {
  return <div className="w-full">{children}</div>;
}

export default Footer;
