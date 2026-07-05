
import Image from 'next/image';

export default function CoverPage() {
    return (
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.15),transparent_60%)]" />
    
            <div className="absolute top-20 h-48 w-48 rounded-full bg-blue-500/20 blur-3xl" />
    
            <div className="absolute bottom-20 h-48 w-48 rounded-full bg-purple-500/20 blur-3xl" />
    
            <div className="relative z-10 flex flex-col items-center gap-6">
            <div className="h-60 w-60 overflow-hidden rounded-full lg:h-56 lg:w-56">
                <div className="flex h-full w-full items-center justify-center">
                <Image
                    src="/profile.png"
                    alt="Profile Picture"
                    width={200}
                    height={200}
                    loading="eager"
                    className="object-cover"
                />
                </div>
            </div>
    
            {/* Small Information about myself */}

            <div className="space-y-3 text-center">
                <h1 className="text-4xl font-bold text-blue-500/90 lg:text-7xl"
                >
                Saria Darkazanli
                </h1>
    
                <p className="text-lg text-purple-400 lg:text-2xl">
                Mobile & Full Stack Developer
                </p>
            </div>

            {/* Skills */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                Flutter
                </span>
    
                <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-400">
                Swift
                </span>
    
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-400">
                Next.js
                </span>
    
                <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-400">
                Node.js
                </span>
            </div>
    
            <div className="mt-6">
                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                Portfolio 2026
                </p>
            </div>
            </div>
        </div>
    );
}