import type {Metadata} from 'next';
import { Kanit } from 'next/font/google';
import './globals.css';

const kanit = Kanit({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  variable: '--font-kanit',
});

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'I’m Imran, a full-stack developer and blockchain enthusiast dedicated to building impactful, future-ready digital products. My expertise lies at the intersection of modern web technologies, scalable backend architecture, AI-driven experiences, and decentralized systems. I am driven by the challenge of solving complex, real-world problems through clean code, intuitive design, and innovative engineering.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${kanit.variable} bg-[#030303] text-white`}>
      <body className="font-kanit overflow-x-hidden antialiased selection:bg-indigo-500/30 selection:text-indigo-200" suppressHydrationWarning>
        <div className="overflow-x-clip min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
