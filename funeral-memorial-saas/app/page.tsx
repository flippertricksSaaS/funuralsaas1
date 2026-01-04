import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen login-bg flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center text-white space-y-8 animate-fade-in-up">
        <h1 className="font-serif text-6xl md:text-7xl font-bold mb-4">
          Memorial Services
        </h1>
        <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto">
          Beautiful digital memorials that help families celebrate and remember their loved ones
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
          <Link href="/sign-in">
            <Button 
              size="lg" 
              className="bg-white text-admin-primary hover:bg-white/90 font-semibold px-8 py-6 text-lg rounded-xl shadow-2xl hover:shadow-white/20 transition-all duration-300"
            >
              Funeral Home Login
            </Button>
          </Link>
          
          <Link href="/sign-up">
            <Button 
              size="lg" 
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-admin-primary font-semibold px-8 py-6 text-lg rounded-xl transition-all duration-300"
            >
              Get Started
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 pt-16 text-left">
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
            <div className="text-4xl mb-4">🕊️</div>
            <h3 className="font-serif text-2xl font-semibold mb-2">Beautiful Memorials</h3>
            <p className="opacity-90">Create elegant digital memorials with photos, stories, and memories</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="font-serif text-2xl font-semibold mb-2">QR Code Access</h3>
            <p className="opacity-90">Physical keepsakes with QR codes that link to the memorial page</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl">
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="font-serif text-2xl font-semibold mb-2">Family Contributions</h3>
            <p className="opacity-90">Invite family and friends to share photos and memories</p>
          </div>
        </div>

        <p className="text-sm opacity-75 pt-8">
          Trusted by funeral homes nationwide to create lasting digital tributes
        </p>
      </div>
    </div>
  );
}
