
import Box2 from "../molecules/herosection/Box2"
import { hero } from "@/assets/images/images"
import Image from "next/image"
import Floating from "@/app/animations/floating"
export default function Herosection(){

return (
<div className="flex flex-row items-center justify-between w-full max-w-[1200px] mx-auto gap-8">
      <Floating>
   <Image src={hero} alt="heroSection" width={488} height={482} />
      </Floating>
     <Box2 /> 
   
</div>
)

}