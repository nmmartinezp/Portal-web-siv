import Header from "./Header";
import Content from "./Content";
import Footer from "./Footer";
import { ComponentProps, ReactElement } from "react";

type CardProps = {
  children: ReactElement<
    | ComponentProps<typeof Content>
    | ComponentProps<typeof Footer>
    | ComponentProps<typeof Header>
  >[];
  imageSrc: string;
  imageAlt: string;
  className: string;
};

export type { CardProps };
