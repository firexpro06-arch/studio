"use client"

import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ImagePlus, ShieldCheck, CheckCircle2, X, AlertTriangle, ShieldAlert } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function SellPage() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [images, setImages] = useState<string[]>([])
  const imagesRef = useRef<string[]>([])

  // Keep ref in sync for unmount cleanup
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);

  // Clean up all blob URLs only when the component unmounts
  useEffect(() => {
    return () => {
      imagesRef.current.forEach(url => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    const currentCount = images.length
    const remainingSlots = 10 - currentCount
    
    if (remainingSlots <= 0) {
      toast({
        title: "Limit reached",
        description: "You already have 10 images uploaded.",
        variant: "destructive"
      })
      return
    }

    const filesToProcess = files.slice(0, remainingSlots)
    
    if (files.length > remainingSlots) {
      toast({
        title: "Limit exceeded",
        description: `Only ${remainingSlots} images were added. Maximum limit is 10 images.`,
        variant: "destructive"
      })
    }

    const newPreviews = filesToProcess.map((file) => URL.createObjectURL(file))
    setImages(prev => [...prev, ...newPreviews])
    e.target.value = ""
  }

  const removeImage = (index: number) => {
    const urlToRemove = images[index];
    if (urlToRemove.startsWith('blob:')) {
      URL.revokeObjectURL(urlToRemove);
    }
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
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
                          <SelectItem value="coc">COC (Clash of Clans)</SelectItem>
                          <SelectItem value="other">Other Games</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="price">Price (₹)</Label>
                      <Input id="price" type="number" placeholder="e.g. 5000" required className="bg-background" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Listing Title</Label>
                      <Input id="title" placeholder="e.g. Level 72 FF Account" required className="bg-background" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="loginType">Account Login Type</Label>
                      <Select required>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select login type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="fb">Facebook Linked</SelectItem>
                          <SelectItem value="google">Google Linked</SelectItem>
                          <SelectItem value="twitter">Twitter/VK Linked</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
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
                    <div className="flex justify-between items-center">
                      <Label>Account Screenshots ({images.length}/10)</Label>
                      <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Select multiple images at once</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {images.map((src, idx) => (
                        <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-border group">
                          <Image 
                            src={src} 
                            alt={`Preview ${idx}`} 
                            fill 
                            className="object-cover"
                            unoptimized
                          />
                          <button 
                            type="button"
                            onClick={() => removeImage(idx)}
                            className="absolute top-1 right-1 bg-destructive/90 hover:bg-destructive p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10"
                          >
                            <X className="h-3 w-3 text-white" />
                          </button>
                        </div>
                      ))}
                      {images.length < 10 && (
                        <label className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-primary/30 rounded-lg cursor-pointer hover:bg-primary/5 transition-colors">
                          <ImagePlus className="h-6 w-6 text-primary mb-1" />
                          <span className="text-[10px] uppercase font-bold text-muted-foreground">Add Images</span>
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/*" 
                            multiple 
                            onChange={handleImageChange} 
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Security & Middleman Policy Box */}
                  <div className="pt-4">
                    <Alert className="border-secondary/50 bg-secondary/5">
                      <ShieldAlert className="h-5 w-5 text-secondary" />
                      <AlertTitle className="font-bold text-secondary mb-2">Security &amp; Middleman Policy</AlertTitle>
                      <AlertDescription>
                        <ul className="space-y-2 text-sm">
                          <li className="flex gap-2">
                            <span className="font-bold text-secondary">1. Official Middleman Only:</span>
                            All deals must go through Vijay Gaming (Official Middleman) via the WhatsApp button. No direct payments.
                          </li>
                          <li className="flex gap-2">
                            <span className="font-bold text-secondary">2. Video Proof:</span>
                            Recording the screen during login and account transfer is mandatory for any claims.
                          </li>
                          <li className="flex gap-2">
                            <span className="font-bold text-secondary">3. Verification:</span>
                            Only accounts with the '1000% Verified' badge are 100% safe.
                          </li>
                          <li className="flex gap-2">
                            <span className="font-bold text-secondary">4. Scam Protection:</span>
                            Any attempt to bypass the middleman will lead to a permanent ban.
                          </li>
                          <li className="flex gap-2">
                            <span className="font-bold text-secondary">5. Payment Security:</span>
                            Payments are only released after full account verification.
                          </li>
                        </ul>
                      </AlertDescription>
                    </Alert>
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
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  )
}
