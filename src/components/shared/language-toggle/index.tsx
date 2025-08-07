'use client';
import { Check, Globe } from 'lucide-react';

import { Button } from '../../ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '../../ui/dropdown-menu';
import { languages } from '@/i18n/routing';
import { Locale, useLocale } from 'next-intl';
import { startTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useParams } from 'next/navigation';

export function LanguageToggle() {
    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const currentLocale = useLocale();

    const selectedLanguage = languages.find(
        (lang) => lang.locale === currentLocale
    );

    const handleChangeLabguage = (newLocale: Locale) => {
        startTransition(() => {
            router.replace(
                // @ts-expect-error -- TypeScript will validate that only known `params`
                // are used in combination with a given `pathname`. Since the two will
                // always match for the current route, we can skip runtime checks.
                { pathname, params },
                { locale: newLocale }
            );
        });
    };

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="secondary"
                    size="icon"
                    className="rounded-full"
                >
                    <Globe className="size-4 text-primary" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="font-medium">
                {languages.map((language, index) => (
                    <DropdownMenuItem
                        key={index}
                        className="flex justify-between items-center gap-2"
                        onClick={() => handleChangeLabguage(language.locale)}
                    >
                        <div className="flex items-center gap-2">
                            <span>{language.internalName}</span>
                        </div>
                        {language.locale === selectedLanguage?.locale && (
                            <Check className="h-4 w-4" />
                        )}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
