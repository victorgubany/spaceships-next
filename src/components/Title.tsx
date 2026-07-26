export default function Title ({titulo} : {titulo : String}){
    return (
        <>
        <h1 
        className="
        text-amber-300  
        font-bold
        text-3xl
        my-5
        ">{titulo}</h1>
        </>
    )
}