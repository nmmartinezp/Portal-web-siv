import { ReactNode } from "react";

function Header({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <div className="w-full flex md:flex-col gap-1 justify-start max-md:items-center text-white">
      {icon}
      <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
    </div>
  );
}

export default Header;
