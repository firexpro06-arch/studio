
"use client"

import Image from "next/image"
import Link from "next/link"
import { BadgeCheck, Key, MessageCircle } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GameAccount } from "@/types"

interface AccountCardProps {
  account: GameAccount
}

export function AccountCard({ account }: AccountCardProps) {
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const message = `Hi, I'm interested in the "${account.title}" (${account.gameName}) listing for ₹${account.price}. Is it still available? ID: ${account.id}`;
    const url = `https://wa.me/919373277989?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  // Ensure Base64 images are handled correctly
  const mainImage = account.images?.[0] || "https://picsum.photos/seed/placeholder/600/400";

  return (
    <Link href={`/account/${account.id}`}>
      <Card className="group relative h-full flex flex-col overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10 gaming-card-gradient">
        <CardHeader className="p-0">
          <div className="relative aspect-video w-full overflow-hidden bg-muted">
            <Image
              src={mainImage}
              alt={account.title}
              fill
              className="object-cover transition-transform group-hover:scale-110"
              unoptimized={mainImage.startsWith('data:')}
            />
            <div className="absolute top-2 left-2 flex flex-col gap-2">
              <Badge className="bg-background/80 backdrop-blur-sm text-foreground w-fit">
                {account.gameName}
              </Badge>
              {account.isVerified && (
                <Badge className="bg-primary text-primary-foreground flex gap-1 items-center w-fit">
                  <BadgeCheck className="h-3 w-3" />
                  1000% Verified
                </Badge>
              )}
            </div>
            <div className="absolute bottom-2 right-2">
              <Badge variant="secondary" className="bg-secondary/90 text-white">
                Level {account.level}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow space-y-3">
          <h3 className="font-bold text-lg line-clamp-2 group-hover:text-primary transition-colors min-h-[3.5rem]">
            {account.title}
          </h3>
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span>Rank: {account.rank || "Unranked"}</span>
              <span>{account.skins || 0}+ Skins</span>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-secondary">
              <Key className="h-3 w-3" />
              {account.loginType}
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex flex-col gap-3">
          <div className="flex items-center justify-between w-full">
            <div className="text-xl font-bold text-primary">
              ₹{account.price.toLocaleString()}
            </div>
            <Badge variant="outline" className="border-primary/50 text-[10px]">
              View Details
            </Badge>
          </div>
          <Button 
            onClick={handleWhatsAppClick}
            className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white text-xs font-bold gap-2"
          >
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
