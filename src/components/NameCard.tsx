import { FC, PropsWithChildren, useState } from "react";
import styles from "../styles/NameCard.module.css";

export type NameCardProps = PropsWithChildren<{
  img: string;
  name: string;
}>;

export const NameCard: FC<NameCardProps> =  ({ img, name, children }: NameCardProps) => {
  const [called, setCalled] = useState(false);

  console.log("Komponens állapota _called:", name, called);

  const handleClick = () => setCalled(!called);

  return (
    <div
      className={`${styles.container} ${called && styles.called}`}
      onClick={handleClick}
    >
      {called}
      <span>{name}</span>
      <img src={img} alt={name} />
      {children}
    </div>
  );
};
