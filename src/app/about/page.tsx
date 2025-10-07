'use client'

// import { redirect } from 'next/navigation'

// export default function ContactMePage() {
//     const handleButtonClick = () => {
//         redirect('/home');
//     };

//     return (
//         <div>
//             <h1>CONTACT ME PAGE!!!</h1>

//             <button onClick={handleButtonClick}>Go to home page</button>
//         </div>

        
//     )
// }

import Image from 'next/image'
import './style.css'

export default function AboutPage() {
    return (
        <section className="about-container">
        <div className="about-content">
            {/* Kiri: Foto */}
            <div className="about-image">
            <div className="image-frame">
                <Image
                src="/images/sample.jpg"
                alt="About Me"
                width={400}
                height={400}
                className="profile-photo"
                />
            </div>
            </div>

            {/* Kanan: Teks */}
            <div className="about-text">
            <h4 className="intro">who am i</h4>
            <h2 className="hello">
                RIZKY NUGRAHA PRATAMA<span className="dot">.</span>
            </h2>
            <p>
                I am a Web Developer. It is a long time fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more-or-less normal distribution.
            </p>
            <p>
                It is a fact that a reader will be distracted by the readable content of a page
                when looking at its layout. The point of using Lorem Ipsum is that it has a
                more-or-less normal distribution.
            </p>
            </div>
        </div>
        </section>
    )
}
