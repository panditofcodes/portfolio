import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'P / Workspace — Piyush',
  description: 'Portfolio of Piyush Shukla: full-stack web development foundation, ERPNext and Frappe engineering, HRMS, software architecture and business automation.',
  applicationName: 'P / Workspace',
  keywords: ['Piyush Shukla', 'Full Stack MERN Developer', 'React', 'Node.js', 'MongoDB', 'ERPNext', 'Frappe', 'HRMS', 'Python', 'Business Automation', 'Software Engineering'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
