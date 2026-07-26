import DefaultButton from "@/components/DefaultButton";
import Title from "@/components/Title";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <Title titulo={"Conheca o universo de star wars"}></Title>
    <DefaultButton text={"Ver todas"} url="/espaconaves"></DefaultButton>
    </>
  );
}
