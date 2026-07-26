"use client"
import { useParams } from "next/navigation"

import spaceships from "../../../data/spaceships.json"
import Title from "../../../components/Title"
import Image from "next/image";
import DefaultButton from "../../../components/DefaultButton"

export default function SpecificSpaceShip() {

    const params = useParams();
    const categorie = decodeURIComponent(params.slug)


    const spaceship = spaceships.filter((spaceship) => {
        return spaceship.category == categorie
    })

    console.log(spaceship)

    if(!spaceship){
        return (
            <>
            <Title titulo={"Nenhuma nave foi encontrada"}></Title>
            </>
        )
    }

    return (
        <>
            <Title titulo={categorie}></Title>

            <div className="grid grid-cols-3">
                {spaceship.map((spaceship) => {
                    return (
                        <div key={spaceship.id} className="col-auto p-2">
                            <DefaultButton key={spaceship.id}
                                text={spaceship.name}
                                url={`/espaconaves/${spaceship.id}`}>
                            </DefaultButton>
                        </div>
                    );
                })}
            </div>
        </>

    )
}