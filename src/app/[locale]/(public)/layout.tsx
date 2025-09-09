import { Header } from '@/components/layout/header';

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className='bg-primary-2'>
            <Header />
            <div className='pt-12 sm:pt-16'>{children}</div>
        </div>
    );
}
