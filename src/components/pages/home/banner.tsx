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
import { Link } from '@/i18n/navigation';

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
                        delay: 5000,
                    }),
                ]}
            >
                <CarouselContent>
                    {bannerData.map((slide) => (
                        <CarouselItem
                            key={slide.id}
                            className="w-full aspect-[0.7] sm:aspect-[1.2] lg:aspect-video"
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

            <div className="absolute w-full h-full top-0 left-0 z-10 bg-black/60 flex items-center justify-center **:px-8">
                <div className="text-center text-white max-w-4xl">
                    <h1 className="text-3xl md:text-6xl font-bold mb-4 animate-fade-in">
                        {t('title')}
                    </h1>
                    <h2 className="text-lg md:text-3xl font-semibold mb-6 text-yellow-400 animate-fade-in-delay">
                        {t('subtitle')}
                    </h2>
                    <p className="text-sm md:text-xl mb-8 leading-relaxed animate-fade-in-delay-2">
                        {t('description')}
                    </p>
                    <Link href="/products">
                        <Button variant="secondary">{t('cta')}</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
