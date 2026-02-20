
import Image from "next/image"
import { notFound } from "next/navigation"
import { MOCK_ACCOUNTS } from "@/lib/mock-data"
import { Navbar } from "@/components/navbar"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { BadgeCheck, Calendar, ShieldCheck, User, Star, Gamepad2, Trophy, Eye } from "lucide-react"

export default async function AccountDetailsPage({ params }: { params: { id: string } }) {
  const account = MOCK_ACCOUNTS.find(a => a.id === params.id)

  if (!account) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 py-1 px-3">
                  {account.gameName}
                </Badge>
                {account.isVerified && (
                  <Badge className="bg-primary text-primary-foreground flex gap-1 items-center py-1 px-3">
                    <BadgeCheck className="h-4 w-4" />
                    1000% Verified Seller
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold font-headline leading-tight">
                {account.title}
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Posted 2 days ago</span>
                <span className="flex items-center gap-1.5"><Eye className="h-4 w-4" /> 245 Views</span>
              </div>
            </div>

            {/* Gallery Placeholder - In a real app this would be a slider */}
            <div className="space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-2xl">
                <Image 
                  src={account.images[0]} 
                  alt={account.title} 
                  fill 
                  className="object-cover"
                  priority
                  data-ai-hint="gaming high res"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {account.images.map((img, idx) => (
                  <div key={idx} className="relative aspect-video rounded-lg overflow-hidden border border-border cursor-pointer hover:border-primary transition-colors">
                    <Image src={img} alt={`Screenshot ${idx}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>

            <Card className="border-border">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    Account Description
                  </h2>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">
                    {account.description}
                  </p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-border">
                  <div className="bg-card p-4 rounded-xl text-center">
                    <div className="text-muted-foreground text-xs uppercase font-bold mb-1">Level</div>
                    <div className="text-xl font-bold">{account.level}</div>
                  </div>
                  <div className="bg-card p-4 rounded-xl text-center">
                    <div className="text-muted-foreground text-xs uppercase font-bold mb-1">Rank</div>
                    <div className="text-xl font-bold">{account.rank || "N/A"}</div>
                  </div>
                  <div className="bg-card p-4 rounded-xl text-center">
                    <div className="text-muted-foreground text-xs uppercase font-bold mb-1">Skins</div>
                    <div className="text-xl font-bold">{account.skins || 0}+</div>
                  </div>
                  <div className="bg-card p-4 rounded-xl text-center">
                    <div className="text-muted-foreground text-xs uppercase font-bold mb-1">Safety</div>
                    <div className="text-xl font-bold text-primary">100%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            <Card className="bg-card border-primary/20 sticky top-24">
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <div className="text-muted-foreground text-sm">Selling Price</div>
                  <div className="text-4xl font-black text-primary">₹{account.price.toLocaleString()}</div>
                </div>

                <div className="space-y-3 pt-4">
                  <WhatsAppButton 
                    message={`Hi, I'm interested in the "${account.title}" (${account.gameName}) listing. Is it available?`}
                  />
                  <p className="text-[10px] text-center text-muted-foreground uppercase tracking-wider font-bold">
                    Official Middleman Deal Supported
                  </p>
                </div>

                <div className="pt-6 border-t border-border space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm">{account.sellerName}</div>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        <span className="text-[10px] text-muted-foreground ml-1">5.0 (12 sales)</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-3 text-xs border border-primary/20 flex gap-2">
                    <Gamepad2 className="h-4 w-4 text-primary shrink-0" />
                    <span>This seller has successfully completed 10+ middleman deals on this site.</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-card rounded-xl p-6 border border-border">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Trophy className="h-4 w-4 text-secondary" />
                Secure Trading Tips
              </h3>
              <ul className="text-sm space-y-3 text-muted-foreground">
                <li className="flex gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                  Always ask for video proof of the vault/inventory.
                </li>
                <li className="flex gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                  Change the password immediately after purchase.
                </li>
                <li className="flex gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                  Request "Full Access" (Email & Game account).
                </li>
              </ul>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}
