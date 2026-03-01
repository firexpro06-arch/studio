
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

const IMGBB_API_KEY = "c59369bd9e7857dc2fe16f582162b55";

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
    
    // Add to actual file list for processing
    setImageFiles(prev => [...prev, ...filesToProcess])
    
    // Create temporary blob previews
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
    formData.append('key', IMGBB_API_KEY);
    formData.append('image', file);
    
    // Using POST with the key in the body is often more reliable
    const response = await fetch(`https://api.imgbb.com/1/upload`, {
      method: 'POST',
      body: formData,
    });
    
    const data = await response.json();
    if (data.success) {
      return data.data.url;
    } else {
      // Log the specific error from ImgBB for better debugging
      const errorMsg = data.error?.message || 'Image upload failed';
      if (errorMsg.includes('API key')) {
        throw new Error('ImgBB API Key is invalid. Please check your key configuration.');
      }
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
    const formData = new FormData(e.currentTarget);
    
    try {
      // Step 1: Upload images to ImgBB
      toast({ title: "Uploading images...", description: "Please wait while we process your screenshots." });
      const imageUrls = await Promise.all(imageFiles.map(file => uploadToImgBB(file)));

      // Step 2: Save listing to Firestore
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
          toast({ title: "Listing created!", description: "Your account is pending verification and will be live soon." });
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
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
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
              <CardTitle className="text-3xl font-bold">Start Selling Today</CardTitle>
              <CardDescription>Sign in with Google to list your gaming accounts securely.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleLogin} size="lg" className="bg-primary hover:bg-primary/90 glow-green">
                <LogIn className="mr-2 h-5 w-5" /> Sign in to Marketplace
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-primary/20 gaming-card-gradient">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold font-headline">Sell Your Account</CardTitle>
                  <CardDescription>Logged in as {user.displayName}</CardDescription>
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
                      <Label htmlFor="description">Account Description</Label>
                      <Textarea name="description" placeholder="Describe skins, items, etc..." className="min-h-[120px] bg-background" required />
                    </div>
                    <div className="space-y-4">
                      <Label>Account Screenshots ({previews.length}/10)</Label>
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
                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Add Images</span>
                            <input type="file" className="hidden" accept="image/*" multiple onChange={handleImageChange} />
                          </label>
                        )}
                      </div>
                      <p className="text-[10px] text-muted-foreground italic">Note: Images will be hosted securely on ImgBB.</p>
                    </div>
                    <div className="pt-4">
                      <Alert className="border-secondary/50 bg-secondary/5">
                        <ShieldAlert className="h-5 w-5 text-secondary" />
                        <AlertTitle className="font-bold text-secondary mb-2">Security & Middleman Policy</AlertTitle>
                        <AlertDescription>
                          <ul className="space-y-1 text-xs">
                            <li>1. Official Middleman Only via WhatsApp button.</li>
                            <li>2. Video Proof during login is mandatory.</li>
                            <li>3. Only verified badges are 100% safe.</li>
                            <li>4. Scam attempts result in permanent ban.</li>
                          </ul>
                        </AlertDescription>
                      </Alert>
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full py-6 bg-primary text-primary-foreground text-lg font-bold glow-green">
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <Loader2 className="h-5 w-5 animate-spin" /> Processing Uploads...
                        </span>
                      ) : "List Account Now"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20 h-fit">
                <CardHeader><CardTitle className="flex items-center gap-2 text-lg"><ShieldCheck className="h-5 w-5 text-primary" />Seller Rules</CardTitle></CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="flex gap-3"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /><p>Fake details lead to a permanent ban.</p></div>
                  <div className="flex gap-3"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /><p>Upload clear screenshots of the vault.</p></div>
                  <div className="flex gap-3"><CheckCircle2 className="h-4 w-4 text-primary shrink-0" /><p>Price must be market competitive.</p></div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
