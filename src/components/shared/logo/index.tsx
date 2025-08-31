import { Link } from '@/i18n/navigation';
import Image from 'next/image';

export default function Logo() {
    return (
        <div className="relative h-12 sm:h-16 aspect-video">
            <Link href="/" className="w-fit">
                <Image
                    src="/logo.webp"
                    alt="Logo"
                    fill
                    className="object-contain"
                    priority
                />
            </Link>
        </div>
    );
}
