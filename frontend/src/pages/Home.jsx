
import { Link } from "react-router-dom";
import {
  Sparkles,
  ArrowRight,
  Brain,
  FileCheck,
  Target
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b1530] text-white overflow-hidden">

      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-80px)] flex flex-col items-center justify-center text-center px-5 py-16">

        {/* Background Effects */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-600/10 blur-[120px] rounded-full" />

        <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="relative z-10 max-w-4xl mx-auto">

          {/* AI Icon */}
          <div className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Sparkles size={32} className="text-white" />
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Career
            <span className="text-cyan-400">AI</span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-gray-200 mb-6">
            AI-Powered Career Placement Assistant
          </h2>

          <p className="text-gray-400 text-base md:text-lg leading-8 max-w-2xl mx-auto">
            Your intelligent companion for resume optimization,
            interview preparation, skill development, and job matching.
            Build your career with the power of Agentic AI.
          </p>

          {/* Get Started */}
          <Link
            to="/signup"
            className="inline-flex items-center gap-3 mb- 12 pl-5  mt-12 px-9 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white font-bold shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>

          {/* Statistics */}
          <div className="grid grid-cols-3 gap-5 md:gap-12 mt-20 max-w-2xl mx-auto">

            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                95%
              </h3>
              <p className="text-gray-400 text-xs md:text-sm mt-2">
                Resume Analysis
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                10K+
              </h3>
              <p className="text-gray-400 text-xs md:text-sm mt-2">
                Interview Practice
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-white">
                50+
              </h3>
              <p className="text-gray-400 text-xs md:text-sm mt-2">
                Career Skills
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Features Section */}
      <div></div>
      <section id="features" className="relative py-20 px-5 text-center   bg-[#101b38] ">

        <div className="max-w-6xl mx-auto">

          <div className="text-center ">
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to
              <span className="text-cyan-400"> Grow</span>
            </h2>

            <p className="text-gray-400 mt-4">
              Smart AI tools to help you prepare for your dream job.
            </p>
          </div>
  
          <div className="grid md:grid-cols-3 mx-10   gap-6">
         
            {[
              {
                icon: FileCheck,
                title: "Resume Analyzer",
                desc: "Analyze your resume and get intelligent suggestions to improve it."
              },
              {
                icon: Brain,
                title: "Mock Interview",
                desc: "Practice technical and HR interviews with AI-powered feedback."
              },
              {
                icon: Target,
                title: "Skill Gap Analysis",
                desc: "Identify missing skills and build your personalized career roadmap."
              }
              
            ].map((item) => {
              const Icon = item.icon;
            
              return (
                <div
                  key={item.title}
                  className="p-7 rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-cyan-400/40 transition"
                >
                  <div className="flex flex-row items-center justify-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 flex items-center justify-center mb-5">
                    <Icon size={25} className="text-cyan-400" />
                  </div>

                  <h3 className="text-xl font-bold mb-3">
                    {item.title}
                  </h3>
                  </div>

                  <p className="text-gray-400 leading-7">
                    {item.desc}
                  </p>
                </div>
              );
            })}
       
          </div>
        </div>
      </section>

      <Footer />

    </div>
  );
}
