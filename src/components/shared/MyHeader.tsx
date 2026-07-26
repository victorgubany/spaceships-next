import Link from "next/link";

export default function MyHeader() {
    return (
        <>
            <header className="flex justify-center">
                <div className="flex items-center gap-10">
                    <span>
                        Exercicio - Catálogo de espaçonaves
                    </span>
                    <span>
                        
                    </span>
                    <nav className="">
                        <Link href={"/"}>
                            Inicio
                        </Link>
                        <span> | </span>
                        <Link href={"/espaconaves"}>
                            Espaçonaves
                        </Link>
                        <span> | </span>
                        <Link href={"/categorias"}>
                            Categorias
                        </Link>
                    </nav>
                </div>
            </header>
        </>
    )
}