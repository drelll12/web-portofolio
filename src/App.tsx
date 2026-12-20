import {
  FaWhatsapp,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";

import {
  LuLayoutTemplate,
  LuMegaphone,
  LuMonitorCog,
  LuArrowRight,
} from "react-icons/lu";
import { useState } from "react";
import heroImg from "./assets/foto-Photoroom.png";
import "./App.css";

function App() {
  return (
    <>
      <header className="sticky top-0 z-40">
        <nav className="navbar bg-base-100 shadow-sm min-h-20 py-3 px-4 lg:px-12">
          <div className="navbar-start min-w-0">
            <div className="dropdown">
              <button
                type="button"
                tabIndex={0}
                aria-label="Buka menu navigasi"
                className="btn btn-ghost btn-lg px-2 lg:hidden"
              >
                <svg
                  xmlns="http://w3.org"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </button>
              <ul
                tabIndex={-1}
                className="menu menu-md dropdown-content bg-base-100 rounded-box z-50 mt-3 w-60 p-3 shadow-lg text-base"
              >
                <li>
                  <a href="#home">Home</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#portfolio">Portfolio</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
              </ul>
            </div>
            <a
              href="#home"
              className="btn btn-ghost text-base sm:text-lg lg:text-xl font-bold truncate"
            >
              Muhammad Darel Zuhayr / FullStack Developer
            </a>
          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-2 gap-3 text-base font-medium">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#portfolio">Portfolio</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="navbar-end">
            <a
              href="#contact"
              className="btn btn-primary btn-md lg:btn-lg text-base font-semibold transition-transform duration-150 hover:scale-105 active:scale-90 active:shadow whitespace-nowrap"
            >
              Hire Me
            </a>
          </div>
        </nav>
      </header>
      <section id="home">
        <div className="hero bg-base-200 min-h-screen">
          <div className="hero-content flex-col  lg:flex-row-reverse lg:justify-between lg:items-center max-w-none w-full px-6 lg:px-12 gap-8 ">
            <img
              alt="Tailwind CSS hero component"
              src={heroImg}
              className="w-120 max-w-2xl rounded-lg"
            />
            <div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                I'm Web Developer <br />
                Muhammad Darel Zuhayr
              </h1>
              <p className="py-3 text-lg md:text-xl leading-relaxed">
                Web Developer dedicated to crafting fast, responsive, and
                intuitive web experiences. <br /> I bridge the gap between
                design and functionality <br />
                transforming creative ideas and complex concepts into scalable,{" "}
                <br />
                user-centered digital products using modern web technologies.
              </p>
              <div className="flex gap-10">
                <div className="flex items-center gap-2">
                  <a
                    href="https://wa.me/+62895324600355"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    className="btn btn-circle btn-outline btn-primary"
                  >
                    <FaWhatsapp size={20} />
                  </a>

                  <a
                    href="https://instagram.com/mhmmdrlzhyr"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="btn btn-circle btn-outline btn-primary"
                  >
                    <FaInstagram size={20} />
                  </a>

                  <a
                    href="https://linkedin.com/in/muhammad-darel-zuhayr-941099448"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="btn btn-circle btn-outline btn-primary"
                  >
                    <FaLinkedinIn size={20} />
                  </a>

                  <a
                    href="https://github.com/drelll12"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="btn btn-circle btn-outline btn-primary"
                  >
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="bg-base-100 py-20 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">
          {/* Bagian Header Tengah */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#14233C]">
              About Me
            </h2>
            <p className="mt-4 text-base-content/70 text-sm sm:text-base">
              A passionate FullStack Developer dedicated to building modern,
              scalable, and user-friendly web applications.
            </p>
            <div className="w-14 h-[2px] bg-[#324E90] mx-auto mt-5" />
          </div>

          {/* Bagian Konten Utama: Kiri Teks, Kanan Gambar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Kolom Kiri (7 kolom di desktop) */}
            <div className="lg:col-span-7">
              <h3 className="font-serif text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#14233C] leading-snug max-w-lg">
                Developing With a Passion While Exploring The World.
              </h3>
              <div className="w-12 h-[2px] bg-[#324E90] mt-4 mb-8" />

              {/* 2 Kolom Paragraf */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm sm:text-[15px] leading-relaxed text-base-content/75">
                <div className="space-y-5">
                  <p>
                    Hi, I'm Muhammad Darel Zuhayr, a FullStack Developer who
                    loves turning ideas into reliable digital products. I
                    specialize in building responsive interfaces with React,
                    Next.js, and Tailwind CSS, paired with clean and efficient
                    backend architectures.
                  </p>
                  <p>
                    Every line of code I write is focused on performance,
                    clarity, and real-world usability.
                  </p>
                </div>

                <div className="space-y-5">
                  <p>
                    From designing intuitive user experiences to managing APIs
                    and databases, I enjoy handling the entire web development
                    lifecycle with attention to detail.
                  </p>
                  <p>
                    Always curious and eager to learn, I continuously explore
                    new technologies to deliver impactful solutions.
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <a
                  href="https://wa.me/+62895324600355"
                  target="_blank"
                  className="btn bg-primary hover:bg-ghost text-white border-none rounded-md px-7 font-medium transition-transform duration-150 hover:scale-105 active:scale-95"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end pr-4 sm:pr-6">
              <div className="relative w-full max-w-[340px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-primary rounded-xl translate-x-5 -translate-y-4 sm:translate-x-6 sm:-translate-y-5"
                />

                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-Si69Yk0QYKU_PKDrtGHWfAIdYMkRaR0f3usPD6sGgA&s=10"
                  alt="Workspace laptop Muhammad Darel Zuhayr"
                  className="relative z-10 w-full aspect-[4/4.6] object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="portfolio"
        className="relative overflow-hidden bg-[#FAF8F7] py-20 px-6 lg:px-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl bg-base-100 rounded-[100%]"
        />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14233C]">
              PORTFOLIO
            </h2>
            <p className="mt-4 text-base-content/70 text-sm sm:text-base">
              Here are some of the featured projects and solutions I have built.
            </p>
            <div className="w-14 h-[2px] bg-[#324E90] mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1: UI/UX Design */}
            <div className="card bg-base-100 rounded-xl p-8 sm:p-10 text-center shadow-[0_12px_35px_rgba(20,35,60,0.06)] border border-base-200/60 flex flex-col items-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(20,35,60,0.1)]">
              <div className="w-20 h-20 rounded-full bg-[#FDECEB] text-[#324E90] flex items-center justify-center mb-7">
                <LuLayoutTemplate size={30} />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#14233C] mb-4">
                UI/UX Design
              </h3>

              <p className="text-sm sm:text-[15px] leading-relaxed text-base-content/70 mb-8 flex-1">
                Crafting clean, intuitive, and responsive user interfaces
                focused on delivering a seamless experience across desktop and
                mobile devices.
              </p>

              <a
                href="#portfolio"
                aria-label="Lihat detail UI/UX Design"
                className="btn btn-circle btn-sm btn-outline border-[#14233C]/40 text-[#14233C] hover:bg-[#324E90] hover:border-[#324E90] hover:text-white transition-transform duration-150 hover:scale-105 active:scale-90"
              >
                <LuArrowRight size={15} />
              </a>
            </div>

            {/* Card 2: Digital Marketing */}
            <div className="card bg-base-100 rounded-xl p-8 sm:p-10 text-center shadow-[0_12px_35px_rgba(20,35,60,0.06)] border border-base-200/60 flex flex-col items-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(20,35,60,0.1)]">
              <div className="w-20 h-20 rounded-full bg-[#FDECEB] text-[#324E90] flex items-center justify-center mb-7">
                <LuMegaphone size={30} />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#14233C] mb-4">
                Digital Marketing
              </h3>

              <p className="text-sm sm:text-[15px] leading-relaxed text-base-content/70 mb-8 flex-1">
                Optimizing web performance, SEO, and digital presence to help
                brands reach wider audiences and drive measurable online growth.
              </p>

              <a
                href="#portfolio"
                aria-label="Lihat detail Digital Marketing"
                className="btn btn-circle btn-sm btn-outline border-[#14233C]/40 text-[#14233C] hover:bg-[#324E90] hover:border-[#324E90] hover:text-white transition-transform duration-150 hover:scale-105 active:scale-90"
              >
                <LuArrowRight size={15} />
              </a>
            </div>

            {/* Card 3: Web Development */}
            <div className="card bg-base-100 rounded-xl p-8 sm:p-10 text-center shadow-[0_12px_35px_rgba(20,35,60,0.06)] border border-base-200/60 flex flex-col items-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(20,35,60,0.1)]">
              <div className="w-20 h-20 rounded-full bg-[#FDECEB] text-[#324E90] flex items-center justify-center mb-7">
                <LuMonitorCog size={30} />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#14233C] mb-4">
                Web Development
              </h3>

              <p className="text-sm sm:text-[15px] leading-relaxed text-base-content/70 mb-8 flex-1">
                Building end-to-end full-stack web applications with modern
                technologies like React, TypeScript, and Tailwind CSS for high
                performance.
              </p>

              <a
                href="#portfolio"
                aria-label="Lihat detail Web Development"
                className="btn btn-circle btn-sm btn-outline border-[#14233C]/40 text-[#14233C] hover:bg-[#324E90] hover:border-[#324E90] hover:text-white transition-transform duration-150 hover:scale-105 active:scale-90"
              >
                <LuArrowRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="bg-[#FAF8F7] py-20 px-6 lg:px-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#14233C]">
              CONTACT
            </h2>
            <p className="mt-4 text-base-content/70 text-sm sm:text-base">
              Available for freelance projects and full-time opportunities. Let’s connect!
            </p>
            <div className="w-14 h-[2px] bg-[#324E90] mx-auto mt-5" />
          </div>
          <div className="card bg-base-100 rounded-lg p-8 sm:p-12 lg:p-16 shadow-[0_12px_35px_rgba(20,35,60,0.08)] border border-base-200/60">
            {/* Judul Card */}
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14233C]">
              Get In Touch
            </h2>
            <div className="w-12 h-[2px] bg-[#324E90] mt-3 mb-8" />

            {/* Form Input */}
            <form className="space-y-6">
              <div>
                <input
                  type="text"
                  required
                  placeholder="Enter your name *"
                  className="input input-bordered w-full bg-[#FAFAFA] border-base-300/80 rounded-md text-sm sm:text-base placeholder:text-base-content/50 focus:outline-none focus:border-[#324E90]"
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Enter email address *"
                  className="input input-bordered w-full bg-[#FAFAFA] border-base-300/80 rounded-md text-sm sm:text-base placeholder:text-base-content/50 focus:outline-none focus:border-[#324E90]"
                />
              </div>

              <div>
                <textarea
                  rows={5}
                  placeholder="Enter your message"
                  className="textarea textarea-bordered w-full bg-[#FAFAFA] border-base-300/80 rounded-md text-sm sm:text-base placeholder:text-base-content/50 focus:outline-none focus:border-[#324E90]"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="btn bg-[#324E90] hover:bg-[#324E90] text-white border-none rounded-md px-6 font-medium transition-transform duration-150 hover:scale-105 active:scale-95"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      <footer className="bg-[#002D5B] text-white">
        {/* Bagian Atas Footer */}
        <div className="max-w-6xl mx-auto px-6 lg:px-16 py-14 grid grid-cols-1 md:grid-cols-3 items-center gap-8">
          {/* Kiri: Ikon Sosial Media (WhatsApp, Instagram, LinkedIn, GitHub) */}
          <div className="flex items-center justify-center md:justify-start gap-5">
            <a
              href="https://wa.me/+62895324600355"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-white/90 hover:text-[#324E90] transition-transform duration-150 hover:scale-110 active:scale-90"
            >
              <FaWhatsapp size={18} />
            </a>

            <a
              href="https://instagram.com/mhmmdrlzhyr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-white/90 hover:text-[#324E90] transition-transform duration-150 hover:scale-110 active:scale-90"
            >
              <FaInstagram size={18} />
            </a>

            <a
              href="https://linkedin.com/in/muhammad-darel-zuhayr-941099448"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-white/90 hover:text-[#324E90] transition-transform duration-150 hover:scale-110 active:scale-90"
            >
              <FaLinkedinIn size={18} />
            </a>

            <a
              href="https://github.com/drelll12"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-white/90 hover:text-[#324E90] transition-transform duration-150 hover:scale-110 active:scale-90"
            >
              <FaGithub size={18} />
            </a>
          </div>

          {/* Tengah: Logo Lingkaran Ganda Seperti di Gambar */}
          <div className="flex justify-center">
            <a
              href="#home"
              aria-label="Kembali ke atas"
              className="relative flex items-center justify-center w-16 h-16 transition-transform duration-150 hover:scale-105"
            >
              {/* Lingkaran Merah Koral di Kanan */}
              <span className="w-11 h-11 rounded-full bg-[#324E90] translate-x-1.5" />
              {/* Lingkaran Garis Putih di Kiri */}
              <span className="absolute w-11 h-11 rounded-full border border-white/80 -translate-x-1.5 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.75)_0px,rgba(255,255,255,0.75)_1px,transparent_1px,transparent_4px)]" />
            </a>
          </div>

          {/* Kanan: Alamat Email */}
          <div className="flex justify-center md:justify-end">
            <a
              href="mailto:mail@example.com"
              className="font-serif text-lg sm:text-xl text-white hover:text-[#324E90] transition-colors duration-150"
            >
              mhmmddarel998@gmail.com
            </a>
          </div>
        </div>

        {/* Garis Pemisah & Copyright */}
        <div className="border-t border-white/15 py-6 px-6 text-center">
          <p className="text-xs sm:text-sm text-white/80">
            Copyright © 2026 Personal Portfolio
          </p>
        </div>
      </footer>
    </>
  );
}

export default App;
