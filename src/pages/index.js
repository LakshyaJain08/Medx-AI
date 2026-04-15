import Image from "next/image";
import localFont from "next/font/local";
import React from 'react';
import Navbar from '../components/navbar';
import Threebg from "@/components/three";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const DUBAI = localFont({
  src: "./fonts/DUBAI-MEDIUM.ttf",
  variable: "--font-dubai",
});

export default function Home() {
  return (
    <>
      <div className="absolute h-full w-full font-dubai dubai.variable"><Threebg/></div>
      <div className="my-5 mx-12 flex justify-center flex-col">
        <Navbar />
        <div>
          <div className='flex flex-col justify-between'>
            <div className="pt-10 text-8xl relative z-0">
              AI
            </div>
            <div className="pt-0 text-8xl relative z-0">
              POWERED
            </div>
          </div>

          <p className="absolute bottom-5 text-left">
            Transforming Healthcare,one click at a time
          </p>

          <div className='mix-blend-difference absolute bottom-5 right-12 flex flex-col justify-between text-right'>
            <div className="pt-10 text-8xl relative z-0 ">
              MEDICAL
            </div>
            <div className="pt-0 text-8xl relative z-0">
              DIAGNOSIS
            </div>
          </div>

          <div className='mix-blend-difference absolute bottom-5 right-12 flex flex-col justify-between text-right' style={{bottom: "-25rem"}}>
            <div className="pt-10 text-5xl relative z-0 right-0">
            Healthcare Redefined 
            </div>
            <div className="pt-0 text-xl relative z-0 w-1/4 left-12">
            MedX enhances healthcare efficiency through centralized records and AI-driven insights, enabling faster diagnoses and improved collaboration. Its focus on early disease detection and personalized medicine empowers both providers and patients for a healthier future.
            </div>
          </div>
        </div>
      </div>

      {/* Problem Section */}
      <section id="problem" className="min-h-screen flex items-center justify-center py-20 px-12 bg-gradient-to-b from-transparent to-indigo-900 to-opacity-20">
        <div className="max-w-4xl">
          <h2 className="text-6xl font-bold mb-8 text-center">THE PROBLEM</h2>
          <p className="text-2xl text-center leading-relaxed">
            Healthcare systems today face critical challenges: fragmented medical records, delayed diagnoses, 
            and inefficient communication between providers. Patients struggle to manage their health data, 
            while doctors spend valuable time searching for information instead of providing care.
          </p>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="min-h-screen flex items-center justify-center py-20 px-12 bg-gradient-to-b from-transparent to-cyan-900 to-opacity-20 mt-96">
        <div className="max-w-4xl">
          <h2 className="text-6xl font-bold mb-8 text-center">THE SOLUTION</h2>
          <p className="text-2xl text-center leading-relaxed">
            MedX AI provides a comprehensive platform that centralizes medical records, leverages artificial intelligence 
            for faster and more accurate diagnoses, and enables seamless collaboration between healthcare providers. 
            Our solution empowers patients with control over their health data while giving doctors the insights they need 
            for better decision-making.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center py-20 px-12 bg-gradient-to-b from-transparent to-blue-900 to-opacity-20">
        <div className="max-w-4xl">
          <h2 className="text-6xl font-bold mb-8 text-center">ABOUT MEDX AI</h2>
          <p className="text-2xl text-center leading-relaxed mb-6">
            MedX AI is revolutionizing healthcare by combining cutting-edge artificial intelligence with user-friendly design. 
            We believe that technology should make healthcare more accessible, efficient, and personal.
          </p>
          <p className="text-2xl text-center leading-relaxed">
            Our mission is to transform healthcare into a more intelligent, connected, and patient-centric experience. 
            By putting AI to work in diagnosis and health management, we're enabling better outcomes for everyone.
          </p>
        </div>
      </section>
    </>
  );
}
