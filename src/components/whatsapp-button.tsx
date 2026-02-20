
"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface WhatsAppButtonProps {
  phoneNumber?: string
  message?: string
  className?: string
  variant?: "default" | "outline" | "secondary" | "ghost" | "link" | "destructive"
}

export function WhatsAppButton({ 
  phoneNumber = "+919876543210", 
  message = "Hello, I am interested in this account listing on GameSwap Zone.",
  className,
  variant = "default"
}: WhatsAppButtonProps) {
  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`
    window.open(url, "_blank")
  }

  return (
    <Button 
      onClick={handleClick}
      className={cn(
        "w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-6 text-lg transition-all flex items-center justify-center gap-3 shadow-lg",
        className
      )}
    >
      <MessageCircle className="h-6 w-6" />
      Chat on WhatsApp
    </Button>
  )
}
