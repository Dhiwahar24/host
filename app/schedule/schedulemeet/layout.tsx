import type { Metadata } from 'next';
import './globals.css';
 

export const metadata: Metadata = {
  title: 'Hospital Appointment Scheduling Web',
  description: 'Frontend interview challenge - Doctor appointment scheduling system',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased bg-gray-50 min-h-screen flex flex-col items-center justify-center p-12">
        <main className="w-full max-w-xl">
          {children}
        </main>
      </body>
    </html>
  );
}
