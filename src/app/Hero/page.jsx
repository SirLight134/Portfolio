import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaDownload } from "react-icons/fa";
import AnimatedText from "../../components/AnimatedText";
export default function Hero() {
  return (
    <div className="bg-gray-100">
      <div className="max-w-3xl mx-auto text-center px-4 py-12">
        <h1 className="font-bold text-4xl lg:text-4xl lg:text-6xl mb-6">
          <AnimatedText> I'm </AnimatedText>
          <span className="text-blue-500">
            <AnimatedText>Ibrahim Saad </AnimatedText>
          </span>
          <AnimatedText> Full-Stack Developer</AnimatedText>
        </h1>
        <p className="text-center w-lg align-center mx-auto ">
          I'm a Full-Stack Developer specializing in Node.js, cloud-native
          applications, and DevOps practices. I build scalable, secure, and
          efficient web solutions—from backend APIs to cloud
          infrastructure—bridging development and operations for seamless
          deployment and reliability.
        </p>
        <img
          src="/images/Profile.jpg"
          alt="Ibrahim Saad"
          className="mt-8 mx-auto w-132 h-132 md:w-140 md:h-140 rounded-full object-cover border-2 border-black shadow-md "
        />
        <ul className="flex mt-5 ml-15">
          <button className="cursor-pointer flex w-40 bg-blue-500 hover:bg-blue-400 text-white font-bold py-2 px-4 border-b-4 border-blue-700 hover:border-blue-500 rounded">
            View Projects <FaArrowRight className="mx-auto mt-1" />
          </button>
          <button className="cursor-pointer w-30 font-bold border rounded ml-5">
            Contact Me
          </button>

          <a
            href="https://github.com/SirLight35"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="cursor-pointer p-2 px-5 font-bold border rounded ml-5 text-2xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/ibrahim-saad-tawfik/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Linkedin profile"
            className="cursor-pointer p-2 px-5 font-bold border rounded ml-5 text-2xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="/public/IbrahimSaadTawfik_CV.pdf"
            download
            className="flex cursor-pointer p-2 px-5 font-bolder border rounded ml-5 text-base items-center"
          >
            <FaDownload className="mx-auto " />
            Resume
          </a>
        </ul>
      </div>
    </div>
  );
}
