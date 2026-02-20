import { MOCK_ACCOUNTS } from "@/lib/mock-data"
import { AccountCard } from "@/components/account-card"
import { Navbar } from "@/components/navbar"
import { ShieldCheck, TrendingUp, Users, ShieldAlert, Instagram, Youtube } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="container mx-auto relative z-10 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight font-headline">
            Buy & Sell Gaming Accounts <br />
            <span className="text-gradient">Fast & Secure</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The most trusted marketplace for Free Fire, BGMI, and COC accounts. 
            All deals are handled by certified middlemen.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 max-w-4xl mx-auto">
            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-primary/20">
              <ShieldCheck className="h-10 w-10 text-primary" />
              <div className="text-left">
                <div className="font-bold">100% Safe</div>
                <div className="text-xs text-muted-foreground">Verified listings only</div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-primary/20">
              <TrendingUp className="h-10 w-10 text-primary" />
              <div className="text-left">
                <div className="font-bold">Best Prices</div>
                <div className="text-xs text-muted-foreground">Market competitive rates</div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-card p-4 rounded-xl border border-primary/20">
              <Users className="h-10 w-10 text-primary" />
              <div className="text-left">
                <div className="font-bold">Trust Deals</div>
                <div className="text-xs text-muted-foreground">Middleman support</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Background glow effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(50,205,50,0.1)_0%,transparent_50%)]" />
      </section>

      {/* Marketplace Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-bold font-headline">Explore Listings</h2>
            <p className="text-muted-foreground">Find the perfect account for your rank grind</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">All Games</button>
            <button className="px-4 py-2 rounded-lg bg-card text-foreground text-sm font-medium border border-border hover:border-primary transition-colors">Free Fire</button>
            <button className="px-4 py-2 rounded-lg bg-card text-foreground text-sm font-medium border border-border hover:border-primary transition-colors">BGMI</button>
            <button className="px-4 py-2 rounded-lg bg-card text-foreground text-sm font-medium border border-border hover:border-primary transition-colors">COC</button>
            <button className="px-4 py-2 rounded-lg bg-card text-foreground text-sm font-medium border border-border hover:border-primary transition-colors">Others</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {MOCK_ACCOUNTS.map((account) => (
            <AccountCard key={account.id} account={account} />
          ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-card py-16 mt-12 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Want to Sell Your Account?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands of gamers who sell their accounts safely through our platform. 
            Quick verification and instant WhatsApp support.
          </p>
          <div className="flex justify-center gap-4">
            <button className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-bold hover:bg-primary/90 glow-green transition-all">
              List My Account
            </button>
          </div>
        </div>
      </section>
      
      <footer className="py-12 border-t border-border mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <div className="flex justify-center gap-6 mb-6">
            <a 
              href="https://www.instagram.com/vijay_izumi/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              title="Follow on Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a 
              href="https://www.youtube.com/@VIJAY_IZUMI" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="p-2 rounded-full bg-muted hover:bg-destructive hover:text-white transition-all duration-300"
              title="Subscribe on YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>
          </div>
          
          <p>© 2024 GameSwap Zone. All rights reserved.</p>
          <p className="mt-2">Disclaimer: We are not affiliated with Garena, Krafton or Supercell.</p>
          
          <div className="mt-6">
            <Dialog>
              <DialogTrigger asChild>
                <button className="text-xs hover:text-primary underline underline-offset-4 transition-colors">
                  Privacy &amp; Safety Policy
                </button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-card border-border max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-2xl font-bold text-secondary">
                    <ShieldAlert className="h-6 w-6" />
                    Security &amp; Middleman Policy
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground pt-4 text-left">
                    To ensure the safest trading experience for all our users, we strictly enforce the following rules:
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4 text-left">
                  <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                    <h4 className="font-bold text-secondary mb-1">1. Official Middleman Only</h4>
                    <p className="text-sm">All deals must go through Vijay Gaming (Official Middleman) via the WhatsApp button. No direct payments are permitted.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                    <h4 className="font-bold text-secondary mb-1">2. Video Proof</h4>
                    <p className="text-sm">Recording the screen during login and account transfer is mandatory for any claims or disputes.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                    <h4 className="font-bold text-secondary mb-1">3. Verification</h4>
                    <p className="text-sm">Only accounts with the '1000% Verified' badge have been fully vetted by our team and are considered 100% safe.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                    <h4 className="font-bold text-secondary mb-1">4. Scam Protection</h4>
                    <p className="text-sm">Any attempt to bypass the middleman system or use unauthorized payment methods will lead to a permanent ban.</p>
                  </div>
                  <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
                    <h4 className="font-bold text-secondary mb-1">5. Payment Security</h4>
                    <p className="text-sm">Payments are held in escrow and only released to the seller after full account verification and successful transfer.</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </footer>
    </div>
  )
}
