import { Link } from '@/i18n/navigation';
import Logo from '../shared/logo';
import { ThemeToggle } from '../shared/theme-toggle';
import { LanguageToggle } from '../shared/language-toggle';
import { Button } from '../ui/button';
import { useTranslations } from 'next-intl';

export const Header = () => {
    const t = useTranslations('Header');
    const items = [
        {
            href: '/projects',
            label: t('projects'),
        },
        {
            href: '/products',
            label: t('products'),
        },
        {
            href: '/about',
            label: t('about'),
        },
        {
            href: '/contact',
            label: t('contact'),
        },
        {
            href: '/blog',
            label: t('blog'),
        },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-secondary/95 backdrop-blur supports-[backdrop-filter]:bg-secondary/60 shadow">
            <div className="custom-container flex items-center">
                <div className="flex-1">
                    <div>
                        <Logo />
                    </div>
                </div>
                <div className="flex items-center gap-5 absolute left-1/2 transform -translate-x-1/2">
                    {items.map((item) => (
                        <Link
                            href={item.href}
                            key={item.href}
                            className="hover:underline text-primary font-semibold"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>
                <div className="flex-1 flex gap-2 justify-end">
                    <ThemeToggle />
                    <LanguageToggle />
                    <Button>{t('consultation')}</Button>
                </div>
            </div>
        </header>
    );
};
