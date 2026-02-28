"use client"

import Link from "next/link"
import { Gamepad2, PlusCircle, Search, LogIn, LogOut, User as UserIcon, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useUser, useAuth } from "@/firebase"
import { signInWithPopup, GoogleAuthProvider, signOut } from "firebase/auth"
import { toast } from "@/hooks/use-toast"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Authorized admin email
const ADMIN_EMAIL = "didifixing36@gmail.com";

export function Navbar() {
  const { user, loading } = useUser()
  const auth = useAuth()

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      toast({ title: "Welcome!", description: "You are now signed in." });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Login failed", description: e.message });
    }
  }

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({ title: "Signed out", description: "Come back soon!" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Logout failed", description: e.message });
    }
  }

  const isAdmin = user?.email === ADMIN_EMAIL;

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
          {isAdmin && (
            <Link href="/admin" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
              <ShieldCheck className="h-4 w-4" /> Admin Panel
            </Link>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-5 w-5" />
          </Button>
          
          <Link href="/sell" className="hidden sm:block">
            <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 transition-all">
              <PlusCircle className="mr-2 h-4 w-4" />
              Sell Account
            </Button>
          </Link>

          {!loading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                    <Avatar className="h-10 w-10 border border-primary/20">
                      <AvatarImage src={user.photoURL || ""} alt={user.displayName || ""} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {user.displayName?.charAt(0) || <UserIcon className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/sell" className="cursor-pointer">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      <span>List an Account</span>
                    </Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin" className="cursor-pointer text-primary">
                        <ShieldCheck className="mr-2 h-4 w-4" />
                        <span>Admin Panel</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive focus:text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={handleLogin} className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green transition-all">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Button>
            )
          )}
        </div>
      </div>
    </nav>
  )
}
