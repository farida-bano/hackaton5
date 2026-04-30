import type { AppProps } from 'next/app'
import Head from 'next/head'
import './globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Multi-Channel Digital Support Platform" />
        <title>SupportHub - Multi-Channel Support</title>
      </Head>
      <Component {...pageProps} />
    </>
  )
}
