import Button from "../components/button.jsx";
import Link from "next/link";

export default function Redirect(){
    return(
        <>
        <section className="rounded-b-[56px] bg-[#A4C086] pt-25 pb-60 px-[40px] font-sans flex flex-col items-center text-secondary p-8 gap-[30px]">
        
       <p className="text-[48px] text-[#092D13] opacity-[70%] text-center font-bold max-w-prose w-[818px]">Oops. Something went wrong.</p>
       <Link href="/"><Button>Return to Home</Button></Link>
      </section>
      
        </>
    )
}