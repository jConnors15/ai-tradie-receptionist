import './globals.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Every Missed Call Is a Job Gone | AI Receptionist for Tradies',
  description:
    'Our AI receptionist answers every call in under 60 seconds — qualifies the lead, flags urgent jobs, and sends you a clear summary. Built for plumbers, electricians, HVAC and trade businesses.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
