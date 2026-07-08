import React from "react";
import { FiCheck } from "react-icons/fi";

const features = [
  "AI Email Generator",
  "Email Improver",
  "Tone Converter",
  "Meeting Notes → Email",
  "AI Writing Assistant",
  "Templates",
  "Email History",
];

const AuthHero = () => (
  <div className="hidden lg:flex lg:w-[45%] relative flex-col justify-between bg-gradient-to-br from-primary-700 via-primary to-indigo p-12 text-white overflow-hidden">
    {/* decorative floating shapes */}
    <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
    <div className="absolute bottom-10 -left-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-12">
        <div className="h-10 w-10 rounded-xl bg-white/15 flex items-center justify-center text-xl">🤖</div>
        <span className="font-bold text-xl">Draftly AI</span>
      </div>

      <h1 className="text-4xl font-extrabold leading-tight mb-4">
        Write Smarter.
        <br />
        Communicate Better.
      </h1>
      <p className="text-white/80 mb-10 max-w-sm">
        Generate, rewrite, improve and summarize professional emails using AI.
      </p>

      <ul className="space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-white/90">
            <span className="h-5 w-5 rounded-full bg-white/20 flex items-center justify-center">
              <FiCheck size={12} />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </div>

    <div className="relative z-10 flex items-center justify-center mt-10">
      <div className="relative h-56 w-56">
        <div className="absolute inset-0 rounded-3xl bg-white/10 rotate-6" />
        <div className="absolute inset-0 rounded-3xl bg-white/10 -rotate-6" />
        <div className="absolute inset-0 flex items-center justify-center text-7xl">
          🤖
        </div>
        <span className="absolute top-2 right-4 text-3xl animate-fadeIn">✨</span>
        <span className="absolute bottom-4 left-2 text-3xl">💬</span>
        <span className="absolute bottom-10 right-0 text-3xl">📄</span>
      </div>
    </div>
  </div>
);

export default AuthHero;
