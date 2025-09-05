import Head from 'next/head'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-green-200">
      <Head>
        <title>Noospace</title>
      </Head>
      <main className="flex flex-col items-center justify-center flex-1 px-4 text-center">
        <h1 className="text-3xl font-bold mb-6">
          Welcome to Noospace – archaic communication in the McKenna style, connected through your Solana wallet.
        </h1>
        <div className="flex flex-col space-y-4">
          <Link href="https://v8-five-dun.vercel.app/?mode=wallet" passHref>
            <button className="px-6 py-3 bg-green-700 hover:bg-green-600 rounded-lg text-white font-semibold">
              Continue with Wallet
            </button>
          </Link>
          <Link href="https://v8-five-dun.vercel.app/?mode=guest" passHref>
            <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-semibold">
              Continue without Wallet
            </button>
          </Link>
        </div>
      </main>
    </div>
  )
}
