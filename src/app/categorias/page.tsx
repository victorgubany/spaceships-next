import DefaultButton from "@/components/DefaultButton";
import Title from "@/components/Title";

import spaceships from "../../data/spaceships.json"




export default function categorias() {
    let allCategories : string[] = []
    spaceships.forEach((spaceship)=>{
        allCategories.push(spaceship.category)
    })
    let categorias = [...new Set(allCategories)]

   
    return (
        <>
            <Title titulo={"Categorias"}></Title>

            <div className="grid grid-cols-3">
                {categorias.map((categoria) => {
                    return (
                        <div key={categoria} className="col-auto p-2">
                            <DefaultButton key={categoria}
                                text={categoria}
                                url={`/categorias/${categoria}`}>
                            </DefaultButton>
                        </div>
                    );
                })}
            </div>
        </>
    )
}