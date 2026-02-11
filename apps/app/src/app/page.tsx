import FeatureProducts from '@/components/feature-product';
import Header from '@/components/header';
import { Fragment } from 'react';
import footerBG from '@assets/images/footer-bg.png';
import sectionIMG from '@assets/images/home.png';
import Image from 'next/image';
import CategorySlider from '@/components/category-slider/CategorySlider';
import { categoriesData, imagesliderData } from '@data/data';
import ImageSlider from '@/components/ImageSlider';
export default function Home() {
    return (
        <Fragment>
            <Header />
            <FeatureProducts />
            <div className="flex bg-[#251D18] text-white py-16  justify-between items-center flex-col md:flex-row px-16 2xl:px-52" style={{ backgroundImage: `url(${footerBG.src})`, backgroundSize: 'cover', backgroundPosition: 'center', }}>
                <div className="text-2xl md:text-3xl lg:text-5xl font-bold">
                    <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">Terre.D</h1>
                    <p className="mt-2 md:text-lg lg:text-xl">Relaxed, Revitalized, Right at Home</p>
                </div>
                <Image src={sectionIMG} alt="" width={600} height={600} className="w-[300px] md:w-[400px] lg:w-[500px] mt-8 md:mt-0" />
            </div>
            <CategorySlider />
            <ImageSlider images={imagesliderData} />
        </Fragment>
    );
}
