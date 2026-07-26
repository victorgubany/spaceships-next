"use client"
import { useParams } from "next/navigation"

import spaceships from "../../../data/spaceships.json"
import Title from "../../../components/Title"
import Image from "next/image";
import DefaultButton from "../../../components/DefaultButton";

export default function SpecificSpaceShip() {

    const params = useParams();
    const id = params.id

    const spaceship = spaceships.find((spaceship) => {
        return spaceship.id == id
    })

    if (!spaceship) {
        return (
            <>
                <Title titulo={"Nenhuma nave foi encontrada"}></Title>
            </>
        )
    }

    // console.log(spaceship)

    return (

        <>
            <Title titulo={spaceship.name} ></Title>
            <Image className="mx-auto" loading="eager" alt={spaceship.name} src={spaceship.imageUrl} width={700} height={700}></Image>
            <p className="py-2">Classe: {spaceship.category}</p>
            <p className="py-2">Modelo: {spaceship.model}</p>
            <p className="py-2">{spaceship.description}</p>
            <div className="flex justify-between w-full">
                <div>
                    <DefaultButton text="Voltar para espaçonaves" url="/espaconaves"></DefaultButton>
                </div>

                <div className="flex gap-4">
                    {
                        id >= 2 && (
                            <DefaultButton text="Anterior" url={`/espaconaves/${Number(id) - 1}`}></DefaultButton>
                            )
                    }
                    {
                        id <= 19 && (
                            <DefaultButton text="Próxima" url={`/espaconaves/${Number(id) - 1}`}></DefaultButton>
                        )
                    }
                </div>
            </div>
        </>
    )
}