import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'Pet Project 3',
    description: 'Whitepace Landing Page',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`antialiased`}>{children}</body>
        </html>
    );
}
