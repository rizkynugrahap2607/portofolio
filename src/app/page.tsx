import Image from 'next/image'

export default function Home() {
    return (
        <section className="min-h-screen bg-gray-900 text-white flex flex-col justify-center">
        <div className="container mx-auto flex flex-col md:flex-row items-center px-6 md:px-12">
            {/* Kiri: Teks */}
            <div className="flex-1 text-center md:text-left space-y-6">
            <h1 className="text-sm font-semibold tracking-widest text-gray-400">
                MY NAME IS
            </h1>
            <h2 className="text-5xl md:text-6xl font-bold text-white">
                RIZKY NUGRAHA PRATAMA
            </h2>
            <p className="text-lg text-gray-300">
                I&apos;M A <span className="text-yellow-400 font-semibold">WEB DEVELOPER</span>
            </p>
            <button className="bg-yellow-400 text-gray-900 font-semibold py-3 px-6 rounded hover:bg-yellow-500 transition">
                HIRE ME
            </button>
            </div>

            {/* Kanan: Foto */}
            <div className="flex-1 mt-10 md:mt-0 flex justify-center md:justify-end relative">
            <div className="w-72 h-72 md:w-96 md:h-96 overflow-hidden rounded-lg shadow-lg">
                <Image
                src="/images/sample.jpg"
                alt="Rizky"
                width={400}
                height={400}
                className="object-cover w-full h-full grayscale"
                />
            </div>
            </div>
        </div>
        </section>
    )
}