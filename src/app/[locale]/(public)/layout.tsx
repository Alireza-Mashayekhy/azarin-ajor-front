import { Header } from '@/components/layout/header';

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <>
            <Header />
            <div className="pt-16">{children}</div>
        </>
    );
}
