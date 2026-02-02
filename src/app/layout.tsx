import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Provider } from './ui-theme/provider';
import { MovieQueryProvider } from '@/contexts/MovieQueryContext';
import { WeatherContextProvider } from '@/contexts/WeatherQueryContext';
import { ApolloWrapper } from './ApolloWrapper';

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
});
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
});

export const metadata: Metadata = {
  title: 'SWR Test App',
  description: 'Testing CSR',
};

export default function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props;
  return (
    <html suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Provider>
          <ApolloWrapper>{children}</ApolloWrapper>
        </Provider>
      </body>
    </html>
  );
}
