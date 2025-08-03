import Navbar from "@/components/Navbar";
import Image from "next/image";
import galeri1 from '../../assets/galeri_1.jpeg'
import galeri2 from '../../assets/galeri_2.jpeg'
import galeri3 from '../../assets/galeri_3.jpeg'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export default function Home() {
  return (
    <div className="bg-blue-50">
      <Navbar />
      <div className="px-20 py-10">
        {/* Section Galeri */}
        <div className="space-y-5">
            <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold">Travel Gallery</h1>
          <p className="text-sm ">Explore stunning destinations through our curated collection of travel photography</p>
        </div>
        <Carousel>
          <CarouselContent>
            <CarouselItem className='flex justify-center basis-1/2'><Image src={galeri1} alt="galeri 1" width={4160} height={3119} className="w-[700px] "/></CarouselItem>
            <CarouselItem className='flex justify-center basis-1/2'><Image src={galeri2} alt="galeri 2" width={1440} height={1080} className="w-[700px]"/></CarouselItem>
            <CarouselItem className='flex justify-center basis-1/2'><Image src={galeri3} alt="galeri 3" width={800} height={600} className="w-[700px]"/></CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        </div>
        
      </div>

    </div>
  );
}
