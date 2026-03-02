
"use client"

import { useState } from "react"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth"
import { useFirestore, useAuth, useUser } from "@/firebase"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ImagePlus, ShieldCheck, CheckCircle2, X, ShieldAlert, LogIn, Loader2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { errorEmitter } from "@/firebase/error-emitter"
import { FirestorePermissionError } from "@/firebase/errors"

// Updated ImgBB API Key provided by user
const IMGBB_API_KEY = "29a3d5b0ae83852607904fb14355084d";

export default function SellPage() {
  const router = useRouter()
  const db = useFirestore()
  const auth = useAuth()
  const { user, loading: authLoading } = useUser()
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imageFiles, setImageFiles] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      toast({ title: "Welcome!", description: "You are now signed in." });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Login failed", description: e.message });
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return

    const currentCount = imageFiles.length
    const remainingSlots = 10 - currentCount
    
    if (remainingSlots <= 0) {
      toast({ title: "Limit reached", description: "You already have 10 images uploaded.", variant: "destructive" })
      return
    }

    const filesToProcess = files.slice(0, remainingSlots)
    
    setImageFiles(prev => [...prev, ...filesToProcess])
    
    const newPreviews = filesToProcess.map((file) => URL.createObjectURL(file))
    setPreviews(prev => [...prev, ...newPreviews])
    
    e.target.value = ""
  }

  const removeImage = (index: number) => {
    URL.revokeObjectURL(previews[index])
    setPreviews(prev => prev.filter((_, i) => i !== index))
    setImageFiles(prev => prev.filter((_, i) => i !== index))
  }

  const uploadToImgBB = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('image', file);
    
    // Using query parameter for API key as it's the most reliable for ImgBB v1 API
    const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY.trim()}`, {
      method: 'POST',
      body: formData,
    });
    
    const data = await response.json();
    if (data.success) {
      return data.data.url;
    } else {
      const errorMsg = data.error?.message || 'Image upload failed';
      throw new Error(errorMsg);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!user) {
      toast({ title: "Please sign in", description: "You must be signed in to list an account.", variant: "destructive" });
      return;
    }

    if (imageFiles.length === 0) {
      toast({ title: "Images required", description: "Please upload at least one screenshot.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true)
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    
    try {
      toast({ title: "Processing...", description: "Uploading images and saving your listing." });
      
      const imageUrls: string[] = [];
      for (const file of imageFiles) {
        const url = await uploadToImgBB(file);
        imageUrls.push(url);
      }

      const accountData = {
        gameName: formData.get('game') as string,
        title: formData.get('title') as string,
        price: Number(formData.get('price')),
        level: Number(formData.get('level')),
        rank: formData.get('rank') as string,
        loginType: formData.get('loginType') as string,
        description: formData.get('description') as string,
        images: imageUrls, 
        sellerName: user.displayName || "Anonymous Seller",
        sellerId: user.uid,
        isVerified: false,
        createdAt: serverTimestamp(),
      };

      addDoc(collection(db, "accounts"), accountData)
        .then(() => {
          toast({ title: "Success!", description: "Your listing is pending approval." });
          router.push("/");
        })
        .catch(async (error) => {
          const permissionError = new FirestorePermissionError({
            path: 'accounts',
            operation: 'create',
            requestResourceData: accountData,
          });
          errorEmitter.emit('permission-error', permissionError);
          setIsSubmitting(false);
        });
    } catch (err: any) {
      toast({ title: "Upload Error", description: err.message, variant: "destructive" });
      setIsSubmitting(false);
    }
  }

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary h-12 w-12" /></div>

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        {!user ? (
          <Card className="border-primary/20 text-center p-12">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">Sell Your Account</CardTitle>
              <CardDescription>Sign in with Google to list your gaming accounts securely.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleLogin} size="lg" className="bg-primary hover:bg-primary/90 glow-green">
                <LogIn className="mr-2 h-5 w-5" /> Sign in to Get Started
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-primary/20 gaming-card-gradient">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold font-headline">New Listing</CardTitle>
                  <CardDescription>Enter your account details for verification.</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="game">Select Game</Label>
                        <Select name="game" required>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Select a game" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Free Fire">Free Fire</SelectItem>
                            <SelectItem value="BGMI">BGMI</SelectItem>
                            <SelectItem value="COC">COC (Clash of Clans)</SelectItem>
                            <SelectItem value="Other Games">Other Games</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="price">Price (₹)</Label>
                        <Input name="price" type="number" placeholder="e.g. 5000" required className="bg-background" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="title">Listing Title</Label>
                        <Input name="title" placeholder="e.g. Level 72 FF Account" required className="bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="loginType">Account Login Type</Label>
                        <Select name="loginType" required>
                          <SelectTrigger className="bg-background"><SelectValue placeholder="Select login type" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Facebook Linked">Facebook Linked</SelectItem>
                            <SelectItem value="Google Linked">Google Linked</SelectItem>
                            <SelectItem value="Twitter/VK Linked">Twitter/VK Linked</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="level">Account Level</Label>
                        <Input name="level" type="number" placeholder="e.g. 70" required className="bg-background" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="rank">Current Rank</Label>
                        <Input name="rank" placeholder="e.g. Grandmaster" className="bg-background" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea name="description" placeholder="Skins, items, characters..." className="min-h-[120px] bg-background" required />
                    </div>
                    <div className="space-y-4">
                      <Label>Screenshots ({previews.length}/10)</Label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                        {previews.map((src, idx) => (
                          <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-border group bg-muted">
                            <Image src={src} alt="Preview" fill className="object-cover" unoptimized />
                            <button type="button" onClick={() => removeImage(idx)} className="absolute top-1 right-1 bg-destructive p-1 rounded-full opacity-0 group-hover:opacity-100 z-10"><X className="h-3 w-3 text-white" /></button>
                          </div>
                        ))}
                        {previews.length < 10 && (
                          <label className="aspect-square flex flex-col items-center justify-center border-2 border-dashed border-primary/30 rounded-lg cursor-pointer hover:bg-primary/5">
                            <ImagePlus className="h-6 w-6 text-primary mb-1" />
                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Add</span>
                            <input type="file" className="hidden" accept="image/*" multiple onChange={handleImageChange} />
                          </label>
                        )}
                      </div>
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full py-6 bg-primary text-primary-foreground text-lg font-bold glow-green">
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="h-5 w-5 animate-spin" /> Listing...
                        </span>
                      ) : "List Account Now"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20 h-fit">
                <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShieldCheck className="h-5 w-5 text-primary" />Seller Guide</CardTitle></CardHeader>
                <CardContent className="space-y-4 text-sm text-muted-foreground">
                  <p>• Only provide real account screenshots.</p>
                  <p>• Listings are vetted by Vijay Gaming.</p>
                  <p>• Fake details result in permanent bans.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
