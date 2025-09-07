"use client";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay"
import galeri1 from '../../assets/galeri_1.jpeg'
import galeri2 from '../../assets/galeri_2.jpeg'
import galeri3 from '../../assets/galeri_3.jpeg'
import flayer from '../../assets/FLYER.jpeg'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import TourCard from "./view/TourCard";
import VisaCard from "./view/VisaCard";
import Footer from "@/components/Footer";
import { useGalleryViewModel } from "./view-model/gallery-view-model";

export default function Home() {
  const autoplay = Autoplay({ delay: 2000 }); // inisialisasi di client
  const { gallery, loading, error } = useGalleryViewModel()

  return (
    <div className="bg-blue-50">
      {/* Whatsapp Logo */}
      <div className="fixed bottom-7 right-5 md:bottom-10 md:right-10 z-10">
        <svg xmlns="http://www.w3.org/2000/svg" width="75" height="75" viewBox="0 0 256 258"><defs><linearGradient id="logosWhatsappIcon0" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stopColor="#1faf38" /><stop offset="100%" stopColor="#60d669" /></linearGradient><linearGradient id="logosWhatsappIcon1" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stopColor="#f9f9f9" /><stop offset="100%" stopColor="#fff" /></linearGradient></defs><path fill="url(#logosWhatsappIcon0)" d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004" /><path fill="url(#logosWhatsappIcon1)" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z" /><path fill="#fff" d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64" /></svg>
      </div>
      {/* Whatsapp Logo */}
      <Navbar />
      <div className="px-14 md:px-20 py-10 space-y-20">

        {/* Section Galeri */}
        <div className="space-y-5">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold">Travel Gallery</h1>
            <p className="text-sm ">
              Explore stunning destinations through our curated collection of travel photography
            </p>
          </div>

          {loading && <p className="text-center">Loading gallery...</p>}
          {error && <p className="text-center text-red-500">{error}</p>}

          {!loading && !error && (
            <Carousel plugins={[autoplay]}>
              <CarouselContent>
                {gallery.map((item) => (
                  <CarouselItem key={item.id} className="flex justify-center basis-1/2">
                    <Image
                      src={`http://localhost:3001${item.image}`} // gabungkan base url + path
                      alt={`gallery ${item.id}`}
                      width={700}
                      height={500}
                      className="w-[700px] object-cover rounded-md"
                      unoptimized
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          )}
        </div>
        {/* Section Galeri */}

        {/* Section Tour Package */}
        <div className="space-y-5">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold">Tour Package</h1>
            <p className="text-sm">Discover amazing with our carefully curated tour package. Choose from our Asia and Europe collection for unforgettable experiences</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
            <TourCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
            <TourCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
            <TourCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
            <TourCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
          </div>
        </div>
        {/* Section Tour Package */}

        {/* Section Promos */}
        <div className="space-y-5">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold">Special Promotions</h1>
            <p className="text-sm ">Don't miss our limited-time offers and exclusive deals</p>
          </div>
          <Carousel plugins={[autoplay]}>
            <CarouselContent>
              <CarouselItem className='flex justify-center basis-1/2'><Image src={galeri1} alt="galeri 1" width={4160} height={3119} className="w-[700px] " /></CarouselItem>
              <CarouselItem className='flex justify-center basis-1/2'><Image src={galeri2} alt="galeri 2" width={1440} height={1080} className="w-[700px]" /></CarouselItem>
              <CarouselItem className='flex justify-center basis-1/2'><Image src={galeri3} alt="galeri 3" width={800} height={600} className="w-[700px]" /></CarouselItem>
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        {/* Section Promos */}

        {/* Section Visa */}
        <div className="space-y-5">
          <div className="text-center space-y-2">
            <h1 className="text-2xl font-semibold">Country Visa Guide</h1>
            <p className="text-sm ">Get complete information about visa requirements and processes for various destination countries.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
            <VisaCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
            <VisaCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
            <VisaCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
            <VisaCard
              image={<Image src={flayer} alt="flayer" width={1280} height={1280} className="w-full" />}
              title={'Japan Adventure'}
              description={'Explore the land of the rising sun with tradisional temple, modern cities, and beautiful cherry blossoms'}
            />
          </div>
        </div>
        {/* Section Visa*/}
      </div>
      <Footer />
    </div>
  );
}
