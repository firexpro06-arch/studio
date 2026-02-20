
"use client"

import Link from "next/link"
import { Gamepad2, PlusCircle, Search } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Gamepad2 className="h-8 w-8 text-primary" />
          <span className="text-xl font-bold tracking-tighter sm:text-2xl font-headline">
            GameSwap <span className="text-primary">Zone</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Marketplace
          </Link>
          <Link href="/sell" className="text-sm font-medium hover:text-primary transition-colors">
            How it Works
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          <Link href="/sell">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green transition-all">
              <PlusCircle className="mr-2 h-4 w-4" />
              Sell Account
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  )
}
