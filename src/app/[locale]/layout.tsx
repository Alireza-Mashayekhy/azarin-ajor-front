import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import '../globals.css';
import { NextIntlClientProvider, useLocale } from 'next-intl';
import { ThemeProvider } from '@/providers/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import ApiProvider from '@/providers/api-provider';
import NextTopLoader from 'nextjs-toploader';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'آجرین آجر - پیشگام در صنعت آجر ایران',
    description:
        'تولید کننده برتر آجرهای ساختمانی، نما و تزئینی در ایران. ارائه محصولات با کیفیت بالا و قیمت مناسب با ۳۰ سال تجربه در صنعت آجر.',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = useLocale();
    return (
        <html lang={locale} dir={locale === 'fa' ? 'rtl' : 'ltr'}>
            <body
                className={`${geistSans.variable} ${geistMono.variable} font-auto antialiased`}
            >
                <NextIntlClientProvider>
                    <ApiProvider>
                        <ThemeProvider
                            attribute="class"
                            defaultTheme="system"
                            enableSystem
                            disableTransitionOnChange
                        >
                            <NextTopLoader
                                showSpinner={false}
                                color="#d97706"
                            />
                            {children}
                        </ThemeProvider>
                    </ApiProvider>
                </NextIntlClientProvider>
                <Toaster
                    theme="light"
                    richColors
                    toastOptions={{
                        style: {
                            border: '2px solid',
                        },
                    }}
                />
            </body>
        </html>
    );
}
