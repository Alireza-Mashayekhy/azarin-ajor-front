import { ThemeToggle } from '../shared/theme-toggle';
import { LanguageToggle } from '../shared/language-toggle';
import { Button } from '../ui/button';
import { useTranslations } from 'next-intl';

interface HeaderControlsProps {
    isMobile?: boolean;
}

export const HeaderControls = ({ isMobile = false }: HeaderControlsProps) => {
    const t = useTranslations('Header');

    if (isMobile) {
        return (
            <div className="lg:hidden flex items-center gap-2">
                <Button size="sm">{t('consultation')}</Button>
            </div>
        );
    }

    return (
        <div className="hidden lg:flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <Button>{t('consultation')}</Button>
        </div>
    );
};
