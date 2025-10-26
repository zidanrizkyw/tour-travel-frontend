"use client";

import Appbar from '@/components/layout/Appbar';
import React, { useEffect, useState } from 'react';
import TotalTour from './view/TotalTour';
import TourCard from './view/TourCard';
import Image from 'next/image';
import { ModalAddPackage } from './view/ModalAddPackage';
import { useRouter } from 'next/navigation';
import { useAdminTourPackageViewModel } from './view-model/admin-tour-package-view-model';
import { Button } from '@/components/ui/button';
import { Label } from '@radix-ui/react-label';
import { Input } from '@/components/ui/input';

const Page = () => {
    const [open, setOpen] = useState(false);
    const [authChecked, setAuthChecked] = useState(false);
    const [continent, setContinent] = useState('');
    const [country, setCountry] = useState('');

    const router = useRouter();

    const {
        createTourPackage,
        getTourPackages,
        deleteTourPackage,
        filterTourPackages,
        loading,
        error,
        tourPackages,
    } = useAdminTourPackageViewModel();

    const handleSave = async (pkg) => {
        try {
            await createTourPackage(pkg);
            await getTourPackages();
        } catch (err) {
            alert('Gagal membuat tour package: ' + err.message);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteTourPackage(id);
            await getTourPackages();
        } catch (err) {
            alert('Gagal menghapus tour package: ' + err.message);
        }
    };

    const handleSearch = async () => {
        try {
            await filterTourPackages(continent, country);
        } catch (err) {
            console.log(err.message)
        }
    };

    const handleReset = async () => {
        setContinent('');
        setCountry('');
        await getTourPackages();
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push('/login');
        } else {
            setAuthChecked(true);
            getTourPackages();
        }
    }, [router]);

    if (!authChecked) return <p>Checking authentication...</p>;

    return (
        <div className="space-y-5">
            <div>
                <Appbar
                    page={'Tour Package'}
                    desc={'Change your tour package'}
                    nameButton={'Add Tour Package'}
                    onClick={() => setOpen(true)}
                />
                <hr className="mt-3" />
            </div>

            <TotalTour totalTour={tourPackages.length} />

            <div className="border rounded-lg py-5 px-5 space-y-5">
                <h1 className="font-semibold text-lg">Tour Package</h1>

                {/* ✅ Filter Section */}
                <div className="flex justify-between items-end px-5">
                    <div className="flex space-x-5">
                        <div className="flex flex-col w-72 space-y-2">
                            <Label htmlFor="continent">Continent Tour</Label>
                            <Input
                                id="continent"
                                value={continent}
                                onChange={(e) => setContinent(e.target.value)}
                                placeholder="Enter continent"
                            />
                        </div>

                        <div className="flex flex-col w-72 space-y-2">
                            <Label htmlFor="country">Country Tour</Label>
                            <Input
                                id="country"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                placeholder="Enter country"
                            />
                        </div>
                    </div>
                    <div className='flex space-x-3'>
                        <Button onClick={handleSearch}>Search</Button>
                        <Button
                            variant="outline"
                            onClick={handleReset}
                            className="text-gray-700 border-gray-300 hover:bg-gray-100"
                        >
                            Reset
                        </Button>
                    </div>

                </div>

                {loading && <p>Loading...</p>}
                {error && <p className="text-red-500">{error}</p>}

                {/* ✅ Show message if no packages found */}
                {!loading && tourPackages.length === 0 ? (
                    <div className="text-center py-10">
                        <p className="text-gray-500 text-lg">No Tour Package Found</p>
                        <p className="text-gray-400 text-sm mt-2">Try adjusting your search criteria</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-10">
                        {tourPackages.map((pkg) => (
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
                                onDelete={handleDelete}
                            />
                        ))}
                    </div>
                )}
            </div>

            <ModalAddPackage
                isOpen={open}
                onClose={() => setOpen(false)}
                onSave={handleSave}
            />
        </div>
    );
};

export default Page;
