'use client';

import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from '@/components/ui/carousel';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

interface BannerSlide {
    id: number;
    image: string;
}

const bannerData: BannerSlide[] = [
    {
        id: 1,
        image: '/home/banner_1.png',
    },
    {
        id: 2,
        image: '/home/banner_1.png',
    },
    {
        id: 3,
        image: '/home/banner_1.png',
    },
];

export default function HomeBanner() {
    const t = useTranslations('hero');

    return (
        <div className="relative w-full" data-testid="banner-container">
            <Carousel
                opts={{
                    loop: true,
                }}
                plugins={[
                    Autoplay({
                        delay: 2000,
                    }),
                ]}
            >
                <CarouselContent>
                    {bannerData.map((slide) => (
                        <CarouselItem
                            key={slide.id}
                            className="w-full aspect-video"
                        >
                            <div className="w-full h-full relative">
                                <Image
                                    src={slide.image}
                                    alt={slide.id.toString()}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>{' '}
            </Carousel>

            {/* Content Container */}
            <div className="absolute w-full h-full top-0 left-0 z-10 bg-black/60 flex items-center justify-center **:px-8">
                <div className="text-center text-white max-w-4xl">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
                        {t('title')}
                    </h1>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-yellow-400 animate-fade-in-delay">
                        {t('subtitle')}
                    </h2>
                    <p className="text-lg md:text-xl mb-8 leading-relaxed animate-fade-in-delay-2">
                        {t('description')}
                    </p>
                    <Button variant="secondary">{t('cta')}</Button>
                </div>
            </div>
        </div>
    );
}
