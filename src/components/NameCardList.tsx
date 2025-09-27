import { Children, useState } from "react";
import { NameCard, NameCardProps } from "./NameCard";
import { Container } from "./Container";

type NameCardListProps = {
  array: NameCardProps[];
};

export const users: NameCardProps[] = [
  {
    img: "https://randomuser.me/api/portraits/men/72.jpg",
    name: "Petya",
    children: (
      <>
        <p>Ő Petya,</p>
        <p>Nagyon gazdag</p>
      </>
    ),
  },
  {
    img: "https://randomuser.me/api/portraits/women/66.jpg",
    name: "Erzsi",
    children: (
      <>
        <p>Ő Erzsi,</p>
        <p>Költi Petya pénzét</p>
      </>
    ),
  },
];

export const NameCardList = ({ array }: NameCardListProps) => {
  return (
    <Container>
      {array.map(({ name, ...rest }) => (
        <NameCard {...rest} name={name} key={name} />
      ))}
    </Container>
  );
};
