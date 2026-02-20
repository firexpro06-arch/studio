
"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FloatingWhatsApp() {
  const handleClick = () => {
    const url = `https://wa.me/919373277989?text=${encodeURIComponent("Hi GameSwap Support, I need help with my account deal.")}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <Button 
        onClick={handleClick}
        className="h-16 w-16 rounded-full bg-[#25D366] hover:bg-[#128C7E] text-white shadow-2xl animate-bounce hover:animate-none flex items-center justify-center p-0"
        title="Contact Support"
      >
        <MessageCircle className="h-8 w-8" />
      </Button>
    </div>
  );
}
