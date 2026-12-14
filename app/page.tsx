

const links = [
  {
    name: "Official Website",
    detail: "Explore NEXLEVR",
    icon: "↗",
    url: "https://www.nexlevr.app/",
  },
  {
    name: "WhatsApp Channel", 
    detail: "Join our community",
    icon: "◉",
    url: "https://www.whatsapp.com/channel/0029VagpP7n6RGJARH1bEJ2Z"
 },
  {
    name: "Instagram", 
    detail: "Follow our journey", 
    icon: "◎", 
    url: "https://www.instagram.com/nexlevr/" 
},
  { 
    name: "LinkedIn", 
    detail: "Connect professionally", 
    icon: "in", 
    url: "https://www.linkedin.com/company/nexlevr"
 },
  {
    name: "GitHub", 
    detail: "Explore our projects", 
    icon: "⌘", 
    url: "https://github.com/Nexlevr/Nexlevr" 
},
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#090909] px-5 py-12 text-white">
      <div className="mx-auto flex min-h-[85vh] max-w-md flex-col items-center">

        <div className="mb-10 flex items-center justify-center">
           <img
              src="/nexlevr-logo-transparent.png"
              alt="NEXLEVR Logo"
              className="h-16 w-auto object-contain brightness-0 invert"
            />
         </div>

        <div className="relative mb-8 text-center">
          <div className="pointer-events-none absolute left-1/2 top-20 -z-0 h-40 w-64 -translate-x-1/2 rounded-full bg-red-600/10 blur-[80px]" />
          <p className="mb-4 text-xs font-semibold tracking-[0.4em] text-red-500">
            AI · INNOVATION · TECHNOLOGY
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
            Everything
            <br />
            <span className="text-red-500">NEXLEVR.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xs text-sm leading-7 text-gray-400">
            One place. All our links. Explore our world of intelligent
            products, technology and innovation.
          </p>
        </div>

        <div className="mt-6 w-full space-y-3">
          {links.map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:border-red-500/60 hover:bg-red-500/10"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-lg font-bold text-red-500 transition-colors group-hover:bg-red-500 group-hover:text-white">
                  {link.icon}
                </div>

                <div>
                  <h2 className="text-sm font-semibold">
                    {link.name}
                  </h2>
                  <p className="mt-1 text-xs text-gray-500">
                    {link.detail}
                  </p>
                </div>
              </div>

              <span className="text-lg text-gray-500 transition-all group-hover:translate-x-1 group-hover:text-red-500">
                →
              </span>
            </a>
          ))}
        </div>

        <footer className="mt-auto pt-12 text-center">
          <p className="text-[10px] tracking-[0.3em] text-gray-600">
            BUILT FOR WHAT'S NEXT.
          </p>
          <p className="mt-3 text-xs text-gray-700">
            © 2026 NEXLEVR. ALL RIGHTS RESERVED.
          </p>
        </footer>

      </div>
    </main>
  );
}

