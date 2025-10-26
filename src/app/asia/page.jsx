"use client";
import Footer from '@/components/Footer'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import Navbar from '@/components/Navbar'
import React, { useEffect, useState } from 'react'
import { useTourPackageViewModel } from './view-model/tour-package-view-model';
import { Label } from '@radix-ui/react-label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import TourCard from '../admin/tour-package/view/TourCard';
import Image from 'next/image';

const page = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [country, setCountry] = useState('');
  const {
    filterTourPackages,
    loading,
    error,
    packages,
  } = useTourPackageViewModel();

  const handleSearch = async () => {
    try {
      await filterTourPackages("Asia", country);
    } catch (err) {
      // Error sudah di-handle di view model
      console.error('Filter error:', err);
    }
  };

  const handleReset = async () => {
    setCountry('');
    await filterTourPackages("Asia", "");
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    filterTourPackages("Asia", "");
    localStorage.removeItem("token")
    localStorage.removeItem("user")
  }, []);

  return (
    <div className="landing-bg space-y-5">
      {
        isLoading ? (
          <LoadingSpinner />
        ) : (
          <div>
            <div className="fixed bottom-7 right-5 md:bottom-10 md:right-10 z-10">
              <div className="flex space-x-3 items-center bg-green-700 text-white px-3 py-2 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 256 258"><defs><linearGradient id="logosWhatsappIcon0" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stopColor="#1faf38" /><stop offset="100%" stopColor="#60d669" /></linearGradient><linearGradient id="logosWhatsappIcon1" x1="50%" x2="50%" y1="100%" y2="0%"><stop offset="0%" stopColor="#f9f9f9" /><stop offset="100%" stopColor="#fff" /></linearGradient></defs><path fill="url(#logosWhatsappIcon0)" d="M5.463 127.456c-.006 21.677 5.658 42.843 16.428 61.499L4.433 252.697l65.232-17.104a123 123 0 0 0 58.8 14.97h.054c67.815 0 123.018-55.183 123.047-123.01c.013-32.867-12.775-63.773-36.009-87.025c-23.23-23.25-54.125-36.061-87.043-36.076c-67.823 0-123.022 55.18-123.05 123.004" /><path fill="url(#logosWhatsappIcon1)" d="M1.07 127.416c-.007 22.457 5.86 44.38 17.014 63.704L0 257.147l67.571-17.717c18.618 10.151 39.58 15.503 60.91 15.511h.055c70.248 0 127.434-57.168 127.464-127.423c.012-34.048-13.236-66.065-37.3-90.15C194.633 13.286 162.633.014 128.536 0C58.276 0 1.099 57.16 1.071 127.416m40.24 60.376l-2.523-4.005c-10.606-16.864-16.204-36.352-16.196-56.363C22.614 69.029 70.138 21.52 128.576 21.52c28.3.012 54.896 11.044 74.9 31.06c20.003 20.018 31.01 46.628 31.003 74.93c-.026 58.395-47.551 105.91-105.943 105.91h-.042c-19.013-.01-37.66-5.116-53.922-14.765l-3.87-2.295l-40.098 10.513z" /><path fill="#fff" d="M96.678 74.148c-2.386-5.303-4.897-5.41-7.166-5.503c-1.858-.08-3.982-.074-6.104-.074c-2.124 0-5.575.799-8.492 3.984c-2.92 3.188-11.148 10.892-11.148 26.561s11.413 30.813 13.004 32.94c1.593 2.123 22.033 35.307 54.405 48.073c26.904 10.609 32.379 8.499 38.218 7.967c5.84-.53 18.844-7.702 21.497-15.139c2.655-7.436 2.655-13.81 1.859-15.142c-.796-1.327-2.92-2.124-6.105-3.716s-18.844-9.298-21.763-10.361c-2.92-1.062-5.043-1.592-7.167 1.597c-2.124 3.184-8.223 10.356-10.082 12.48c-1.857 2.129-3.716 2.394-6.9.801c-3.187-1.598-13.444-4.957-25.613-15.806c-9.468-8.442-15.86-18.867-17.718-22.056c-1.858-3.184-.199-4.91 1.398-6.497c1.431-1.427 3.186-3.719 4.78-5.578c1.588-1.86 2.118-3.187 3.18-5.311c1.063-2.126.531-3.986-.264-5.579c-.798-1.593-6.987-17.343-9.819-23.64" /></svg>
                <div className="flex flex-col font-semibold space-y-1">
                  <a className="text-md">Andre Taulany</a>
                  <a href="" className="text-sm">+62 098 897</a>
                  <a href="" className="text-sm">+62 098 897</a>
                </div>
              </div>
            </div>
            <Navbar />
            <div>
              <div className="asia-bg h-[500px] lg:h-screen">
                <div className="px-5 md:px-20 text-white flex items-center h-full">
                  <div className="w-full md:w-2/3 space-y-5">
                    <p className="text-5xl md:text-6xl font-semibold">Discover Asia</p>
                    <p className="font-semibold">Trusted travel partner for your unforgettable journey</p>
                  </div>
                </div>
              </div>
            </div>
            <div className='px-5 md:px-20 py-10 space-y-10'>
              <div className="flex flex-col md:flex-row md:justify-between md:items-center px-5 md:px-10 bg-white rounded-lg shadow-lg py-5 space-y-5 md:space-y-0">
                <div className="flex flex-col w-72 space-y-2">
                  <Label htmlFor="country">Country Tour</Label>
                  <Input
                    id="country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="Enter country"
                  />
                </div>
                <div className='flex space-x-3'>
                  <Button className={'bg-blue-700'} onClick={handleSearch}>Search</Button>
                  <Button
                    variant="outline"
                    onClick={handleReset}
                    className="text-gray-700 border-gray-300 hover:bg-gray-100"
                  >
                    Reset
                  </Button>
                </div>
              </div>

              {/* ✅ Loading State */}
              {loading && (
                <div className="text-center py-10">
                  <p className="text-gray-600">Searching tour packages...</p>
                </div>
              )}

              {/* ✅ Error State */}
              {!loading && error && (
                <div className="text-center py-10">
                  <p className="text-red-500">{error}</p>
                </div>
              )}

              {/* ✅ Empty State - Show only when not loading, no error, and packages is empty */}
              {!loading && !error && packages.length === 0 && (
                <div className="text-center py-10">
                  <p className="text-gray-500 text-lg">No Tour Package Found</p>
                  <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria</p>
                </div>
              )}

              {/* ✅ Data State - Show packages when available */}
              {!loading && !error && packages.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  {packages.map((pkg) => (
                    <TourCard
                      key={pkg.id}
                      id={pkg.id}
                      image={
                        <Image
                          src={`http://localhost:3001${pkg.image}`}
                          alt={pkg.package_name}
                          width={400}
                          height={250}
                          className="rounded-lg object-cover"
                          unoptimized
                        />
                      }
                      title={pkg.package_name}
                      desc={pkg.description}
                      price={pkg.price}
                      filePackage={`http://localhost:3001${pkg.filePackage}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <Footer />
          </div>
        )
      }
    </div>
  )
}

export default page