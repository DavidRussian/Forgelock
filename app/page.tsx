'use client';

import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const sections = {
    what: {
      headline: "Not just voice ID. Not just speaker verification.",
      items: [
        { title: "Presence Recognition", desc: "Knows when you're actually there, not just a recording." },
        { title: "Cadence Fingerprinting", desc: "Your unique rhythm, flow, and emotional frequency." },
        { title: "Multi-User Soul Separation", desc: "Keeps identities and contexts strictly isolated." }
      ]
    },
    why: {
      headline: "Implicit security that feels like magic.",
      items: [
        { title: "Shared AI assistants?", desc: "No more memory contamination between users." },
        { title: "Multi-user machines?", desc: "Context separation is automatic and transparent." },
        { title: "Public demos or edge devices?", desc: "No spoofing, no hijacking, even in open environments." },
        { title: "Voice-controlled environments?", desc: "Verified speakers only. Zero-trust by default." }
      ],
      tagline: "You don't need to \"log in.\" You need to show up in your frequency."
    },
    does: {
      headline: "The spine of identity-first AI.",
      layout: "5-box",
      items: [
        { icon: "🔐", title: "Biometric Voice Vectorization", desc: "Stores multi-dimensional vocal maps with precision." },
        { icon: "🧠", title: "Soul ID Engine", desc: "Routes memory and responses to the correct identity lane instantly." },
        { icon: "🚧", title: "Memory Isolation", desc: "Keeps private data strictly separated from other users and models." },
        { icon: "🎭", title: "Persona Triggering", desc: "Activates your custom behavior stack on recognition." },
        { icon: "🔄", title: "Voice Feedback Loop", desc: "The system talks back in your cloned voice for seamless interaction." }
      ]
    },
    integrates: {
      headline: "Versatile, secure, and ready for deployment.",
      items: [
        { title: "Works with offline LLMs", desc: "Full security even without an internet connection." },
        { title: "Universal API Integration", desc: "Plugs into Slack bots, hardware, or custom apps." },
        { title: "Edge Deployment", desc: "Optimized for laptops, local servers, and shared machines." },
        { title: "Custom Access Tiers", desc: "Define roles: Owner, Operator, Guest, or Observer." }
      ]
    },
    who: {
      headline: "Built for engineers and creators of the future.",
      items: [
        { title: "AI Development Teams", desc: "Building agents for public or shared interactions." },
        { title: "Multi-Brand Creators", desc: "Deploying assistants across various user environments." },
        { title: "Identity Engineers", desc: "Developing tools where security and privacy are paramount." },
        { title: "Privacy Advocates", desc: "Users who demand extreme data isolation and control." }
      ]
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center px-8 md:px-16 lg:px-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/20 via-black to-black" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <p className="text-violet-400 text-sm uppercase tracking-[0.3em] mb-4">Identity Infrastructure</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            ForgeLock<span className="text-violet-500">™</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-400 mb-4 font-light">
            Your voice. Your rhythm. Your machine.
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mb-12">
            Multi-layered voiceprint security that locks AI interfaces to specific people —
            not with passwords, but with their natural voice pattern and emotional cadence.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-[#8b5cf6] hover:bg-[#7c3aed] transition-all duration-300 text-sm font-medium text-white tracking-wide">
              Request Demo
            </button>
            <button className="px-8 py-4 border border-[#1a1a1a] hover:border-[#333] transition-all duration-300 text-sm font-medium text-white tracking-wide bg-transparent">
              View Specs
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Guardian Suite */}
      <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-900 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm uppercase tracking-[0.2em] text-gray-500 mb-12 text-center">Core Infrastructure</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 mb-10">
            {[
              { id: 'what', title: 'What is ForgeLock?' },
              { id: 'why', title: 'Why It Matters' },
              { id: 'does', title: 'What It Does' },
              { id: 'integrates', title: 'How It Integrates' },
              { id: 'who', title: 'Who Is This For' }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => toggleSection(section.id)}
                className={`p-6 border transition-all duration-500 text-[10px] md:text-xs font-medium uppercase tracking-[0.15em] text-center flex items-center justify-center min-h-[80px] leading-relaxed ${activeSection === section.id
                  ? 'border-[#8b5cf6] bg-[#8b5cf6] text-white shadow-[0_0_25px_rgba(139,92,246,0.3)]'
                  : 'border-violet-500/30 bg-[#080808] text-gray-300 hover:border-violet-500/60 hover:text-white hover:bg-violet-500/5 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)]'
                  }`}
              >
                {section.title}
              </button>
            ))}
          </div>

          <div className="transition-all duration-500 overflow-hidden min-h-[400px]">
            {activeSection ? (
              <div key={activeSection} className="animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="max-w-6xl mx-auto text-center py-12 bg-[#050505] border border-[#1a1a1a] p-8 md:p-12">
                  <p className="text-2xl text-gray-300 font-light mb-12 italic">
                    {sections[activeSection as keyof typeof sections].headline}
                  </p>

                  {activeSection === 'does' ? (
                    <div className="space-y-6">
                      <div className="grid md:grid-cols-3 gap-6">
                        {sections.does.items.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="p-8 bg-black border border-[#1a1a1a] hover:border-violet-500/30 transition-colors group text-left">
                            <span className="text-3xl block mb-6 group-hover:scale-110 transition-transform">{item.icon}</span>
                            <h3 className="text-sm uppercase tracking-widest text-violet-400 font-medium mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap justify-center gap-6">
                        {sections.does.items.slice(3, 5).map((item, idx) => (
                          <div key={idx} className="w-full md:w-[calc(33.333%-1rem)] p-8 bg-black border border-[#1a1a1a] hover:border-violet-500/30 transition-colors group text-left">
                            <span className="text-3xl block mb-6 group-hover:scale-110 transition-transform">{item.icon}</span>
                            <h3 className="text-sm uppercase tracking-widest text-violet-400 font-medium mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className={`grid gap-6 ${sections[activeSection as keyof typeof sections].items.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2'}`}>
                        {sections[activeSection as keyof typeof sections].items.map((item, idx) => (
                          <div key={idx} className="p-8 bg-black border border-[#1a1a1a] hover:border-violet-500/30 transition-colors group text-left">
                            <h3 className="text-sm uppercase tracking-widest text-violet-400 font-medium mb-3">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                      {'tagline' in sections[activeSection as keyof typeof sections] && (
                        <p className="text-xl text-gray-500 mt-12 max-w-2xl mx-auto font-light">
                          {(sections[activeSection as keyof typeof sections] as any).tagline}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-32 border border-dashed border-[#1a1a1a] bg-[#050505]/20 flex items-center justify-center h-full">
                <p className="text-gray-500 italic font-light tracking-wide">Select a module to explore the infrastructure.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* The Line */}
      <section className="py-32 px-8 md:px-16 lg:px-24 border-t border-gray-900 bg-gradient-to-b from-gray-950 to-black">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-2xl text-gray-300 leading-relaxed mb-8">
            ForgeLock is not a gate. It's a guardian of presence.
          </p>
          <p className="text-lg text-gray-500 mb-8">
            It's the spine of Soul ID. It's how you keep your machine yours.
          </p>
          <p className="text-violet-400 text-lg">
            Because nobody else sounds like you — and they damn sure shouldn't be able to speak for you.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8 md:px-16 lg:px-24 border-t border-gray-900">
        <div className="text-center">
          <h2 className="text-3xl font-light mb-4">Ready to lock your identity?</h2>
          <p className="text-gray-500 mb-8">Request a private demo.</p>
          <button className="px-12 py-4 bg-[#8b5cf6] hover:bg-[#7c3aed] transition-all duration-300 text-sm font-medium text-white tracking-wide">
            Get Access
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 md:px-16 lg:px-24 border-t border-gray-900">
        <div className="flex justify-center items-center max-w-6xl mx-auto gap-8">
          <p className="text-sm text-gray-600">ForgeLock™ by ArcheForge</p>
          <p className="text-xs text-gray-700">powered by Soul ID</p>
        </div>
      </footer>
    </main>
  );
}
