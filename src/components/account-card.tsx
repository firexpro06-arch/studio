
"use client"

import Image from "next/image"
import Link from "next/link"
import { BadgeCheck, Zap } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GameAccount } from "@/types"

interface AccountCardProps {
  account: GameAccount
}

export function AccountCard({ account }: AccountCardProps) {
  return (
    <Link href={`/account/${account.id}`}>
      <Card className="group relative overflow-hidden transition-all hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10 gaming-card-gradient">
        <CardHeader className="p-0">
          <div className="relative aspect-video w-full overflow-hidden">
            <Image
              src={account.images[0]}
              alt={account.title}
              fill
              className="object-cover transition-transform group-hover:scale-110"
              data-ai-hint="gaming screenshot"
            />
            <div className="absolute top-2 left-2 flex gap-2">
              <Badge className="bg-background/80 backdrop-blur-sm text-foreground">
                {account.gameName}
              </Badge>
              {account.isVerified && (
                <Badge className="bg-primary text-primary-foreground flex gap-1 items-center">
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
        <CardContent className="p-4 space-y-2">
          <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {account.title}
          </h3>
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>Rank: {account.rank || "Unranked"}</span>
            <span>{account.skins || 0}+ Skins</span>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="text-xl font-bold text-primary">
            ₹{account.price.toLocaleString()}
          </div>
          <Button size="sm" variant="outline" className="border-primary/50 hover:bg-primary/10">
            View Details
          </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
