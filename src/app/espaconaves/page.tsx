import DefaultButton from "@/components/DefaultButton";
import Title from "@/components/Title";

import spaceships from "../../data/spaceships.json"

export default function espaconaves() {
    return (
        <>
            <Title titulo={"Todas as naves"}></Title>

            <div className="grid grid-cols-3">
            {spaceships.map( (spaceship)=>{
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