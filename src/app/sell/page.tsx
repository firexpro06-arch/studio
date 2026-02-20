
"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ImagePlus, ShieldCheck, Info, CheckCircle2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"

export default function SellPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [images, setImages] = useState<string[]>([])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // In a real app, this would handle file uploads to a storage bucket
    // For this demo, we'll just simulate adding placeholders
    if (images.length >= 5) {
      toast({
        title: "Limit reached",
        description: "You can upload up to 5 images.",
        variant: "destructive"
      })
      return
    }
    
    // Simulate a delay
    setImages([...images, `https://picsum.photos/seed/${Math.random()}/600/400`])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    toast({
      title: "Listing created!",
      description: "Your account has been submitted for verification.",
    })
    
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-primary/20 gaming-card-gradient">
              <CardHeader>
                <CardTitle className="text-2xl font-bold font-headline">Sell Your Account</CardTitle>
                <CardDescription>Fill in the details below to list your account on the marketplace.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="game">Select Game</Label>
                      <Select required>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select a game" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ff">Free Fire</SelectItem>
                          <SelectItem value="bgmi">BGMI</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input id="price" type="number" placeholder="e.g. 5000" required className="bg-background" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="title">Listing Title</Label>
                    <Input id="title" placeholder="e.g. Level 72 FF Account with Evo Skins" required className="bg-background" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="level">Account Level</Label>
                      <Input id="level" type="number" placeholder="e.g. 70" required className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="rank">Current Rank</Label>
                      <Input id="rank" placeholder="e.g. Grandmaster" className="bg-background" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Account Description</Label>
                    <Textarea 
                      id="description" 
                      placeholder="Describe your account items, skins, and progress in detail..." 
                      className="min-h-[120px] bg-background" 
                      required
                    />
                  </div>

                  <div className="space-y-4">
                    <Label>Screenshots (Max 5)</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {images.map((src, idx) => (
                        <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-border">
                          <img src={src} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                        </div>
                      ))}
                      {images.length < 5 && (
                        <label className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-primary/30 rounded-lg cursor-pointer hover:bg-primary/5 transition-colors">
                          <ImagePlus className="h-6 w-6 text-primary mb-1" />
                          <span className="text-[10px] uppercase font-bold text-muted-foreground">Add Image</span>
                          <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
                        </label>
                      )}
                    </div>
                  </div>

                  <Button type="submit" disabled={isSubmitting} className="w-full py-6 bg-primary text-primary-foreground text-lg font-bold glow-green">
                    {isSubmitting ? "Creating Listing..." : "List Account Now"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-primary/5 border-primary/20 h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Seller Rules
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <p>Provide accurate information. Fake details will lead to a permanent ban.</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <p>Upload clear screenshots of your collection (Lobby, Profile, Vault).</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <p>All deals must be processed via our Official Middleman.</p>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                  <p>Never share your login credentials directly with the buyer.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Info className="h-5 w-5 text-secondary" />
                  Need Help?
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  If you are having trouble listing your account, contact our support team on WhatsApp.
                </p>
                <Button variant="outline" className="w-full border-secondary text-secondary hover:bg-secondary/10">
                  Contact Support
                </Button>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  )
}
