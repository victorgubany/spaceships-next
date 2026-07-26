import Link from "next/link"

export default function DefaultButton({ text, url }: { text: string; url: string }){
    return(
        <>
        <Link href={url}>
            <button className="
            border-2
            rounded-md
            px-8
            py-2
            w-65
            ">{text}</button>
        </Link>
        </>
    )
}