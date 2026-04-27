"use client";
import { useState, useEffect, useRef } from "react";

const links = [
  { id: "sobre-mi",    label: "sobre_mi",    prefix: "01" },
  { id: "proyectos",   label: "proyectos",   prefix: "02" },
  { id: "habilidades", label: "habilidades", prefix: "03" },
  { id: "experiencia", label: "experiencia", prefix: "04" },
];

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [active, setActive]         = useState("");
  const [typed, setTyped]           = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [mounted, setMounted]       = useState(false);
  const typingRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setShowCursor((c) => !c), 530);
    return () => clearInterval(interval);
  }, []);

  const handleNav = (id: string, label: string) => {
    setActive(id);
    setTyped("");
    if (typingRef.current) clearTimeout(typingRef.current);
    let i = 0;
    const type = () => {
      if (i <= label.length) {
        setTyped(label.slice(0, i));
        i++;
        typingRef.current = setTimeout(type, 55);
      }
    };
    type();
  };

  const navClass = scrolled
    ? "fixed top-0 w-full z-50 transition-all duration-300 bg-neutral-950/98 backdrop-blur-md border-b border-emerald-500/30 shadow-lg shadow-emerald-500/5"
    : "fixed top-0 w-full z-50 transition-all duration-300 bg-neutral-950/90 backdrop-blur-sm border-b border-neutral-800";

  const linkBase = "relative flex items-center gap-1.5 px-2 py-1 text-xs font-mono transition-all duration-200 group";
  const linkNormal = linkBase + " text-neutral-500 hover:text-emerald-400";
  const linkActive = linkBase + " text-emerald-400";

  return (
    <nav className={navClass}>
      <div className="max-w-4xl mx-auto px-6 py-3 flex justify-between items-center">

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-emerald-500 font-mono text-xs">{">"}</span>
            <span className="text-emerald-500 font-mono text-xs animate-pulse">_</span>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-mono text-sm tracking-tight">
              jordan<span className="text-emerald-500">.</span>seriche
            </span>
            <span className="text-neutral-600 font-mono text-[9px] tracking-widest">
              <span className="text-emerald-700">const</span>
              {" "}
              <span className="text-sky-500">role</span>
              {" "}
              <span className="text-neutral-500">=</span>
              {" "}
              <span className="text-amber-400">"engineer"</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.id}
              href={"#" + link.id}
              onClick={() => handleNav(link.id, link.label)}
              className={active === link.id ? linkActive : linkNormal}
            >
              <span className="text-neutral-700 font-mono text-[9px] group-hover:text-emerald-800 transition-colors">
                {link.prefix}
              </span>
              <span className="font-mono text-[11px]">
                {link.label}
                {active === link.id && (
                  <span className="text-emerald-300">{"()"}</span>
                )}
              </span>
              {active === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-emerald-500" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {mounted && (
            <div className="hidden md:flex items-center gap-1.5 text-[10px] font-mono text-neutral-600">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-700">online</span>
            </div>
          )}
          <a
            href="#contacto"
            onClick={() => handleNav("contacto", "contacto")}
            className="flex items-center gap-1.5 px-3 py-1.5 font-mono text-[11px] text-emerald-400 border border-emerald-800 rounded hover:bg-emerald-500 hover:text-neutral-950 hover:border-emerald-500 transition-all duration-200"
          >
            <span className="text-emerald-700">{"~"}</span>
            contacto
          </a>
        </div>

      </div>

      {active && (
        <div className="border-t border-neutral-900 bg-neutral-950/80 px-6 py-1 flex items-center gap-2">
          <span className="text-neutral-700 font-mono text-[10px]">{"$"}</span>
          <span className="text-emerald-500 font-mono text-[10px]">
            navigate
            <span className="text-neutral-500">(</span>
            <span className="text-amber-400">"#{active}"</span>
            <span className="text-neutral-500">)</span>
          </span>
          <span className="text-neutral-600 font-mono text-[10px] ml-2">
            {"// "}
            {typed}
            <span className={showCursor ? "opacity-100" : "opacity-0"}>▌</span>
          </span>
        </div>
      )}
    </nav>
  );
}