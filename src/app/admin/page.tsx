
'use client';

import { useMemo, useState } from "react";
import { collection, query, orderBy, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { useFirestore, useCollection, useUser } from "@/firebase";
import { Navbar } from "@/components/navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Trash2, ShieldAlert, Loader2, ExternalLink, Key } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import Image from "next/image";
import Link from "next/link";
import { GameAccount } from "@/types";

// Admin privilege for the user
const ADMIN_EMAIL = "didifixing36@gmail.com"; 

export default function AdminPanel() {
  const db = useFirestore();
  const { user, loading: authLoading } = useUser();
  const [processingId, setProcessingId] = useState<string | null>(null);

  const accountsQuery = useMemo(() => {
    if (!db) return null;
    return query(collection(db, "accounts"), orderBy("createdAt", "desc"));
  }, [db]);

  const { data: accounts, loading: dataLoading } = useCollection<GameAccount>(accountsQuery);

  const handleVerify = async (accountId: string) => {
    setProcessingId(accountId);
    try {
      await updateDoc(doc(db, "accounts", accountId), {
        isVerified: true
      });
      toast({ title: "Success", description: "Account verified and published!" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Update failed", description: e.message });
    } finally {
      setProcessingId(null);
    }
  };

  const handleDelete = async (accountId: string) => {
    if (!confirm("Are you sure you want to delete this listing?")) return;
    setProcessingId(accountId);
    try {
      await deleteDoc(doc(db, "accounts", accountId));
      toast({ title: "Success", description: "Listing deleted." });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Delete failed", description: e.message });
    } finally {
      setProcessingId(null);
    }
  };

  if (authLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary h-12 w-12" /></div>;

  // Temporary public access or strict email check
  const hasAccess = user && user.email === ADMIN_EMAIL;

  if (!hasAccess) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-background">
        <ShieldAlert className="h-20 w-20 text-destructive animate-pulse" />
        <h1 className="text-3xl font-bold">Access Denied</h1>
        <p className="text-muted-foreground text-center px-4">
          Admin privileges required for <strong>{ADMIN_EMAIL}</strong>.
          <br/>Current user: {user?.email || "Not Logged In"}
        </p>
        <div className="flex gap-4">
          <Link href="/">
            <Button variant="outline">Return Home</Button>
          </Link>
          {!user && (
            <Button onClick={() => window.location.href = '/sell'}>Sign In</Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline text-gradient">Admin Control Panel</h1>
            <p className="text-muted-foreground">Managing {accounts.length} total listings</p>
          </div>
          <Badge variant="outline" className="text-primary border-primary">Admin Session Active</Badge>
        </div>

        {dataLoading ? (
          <div className="flex justify-center py-20"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div>
        ) : (
          <div className="grid gap-6">
            {accounts.map((account) => (
              <Card key={account.id} className="overflow-hidden border-border bg-card/50 hover:bg-card/80 transition-colors">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="relative w-full md:w-64 aspect-video">
                      <Image 
                        src={account.images?.[0] || "https://picsum.photos/seed/placeholder/400/225"} 
                        alt={account.title} 
                        fill 
                        className="object-cover"
                        unoptimized={account.images?.[0]?.startsWith('data:')}
                      />
                    </div>
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-xl">{account.title}</h3>
                            {account.isVerified ? (
                              <Badge className="bg-primary text-primary-foreground">Published</Badge>
                            ) : (
                              <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">Pending</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-1">{account.description}</p>
                          <div className="flex flex-wrap gap-3 text-xs pt-2">
                            <span className="bg-muted px-2 py-1 rounded">{account.gameName}</span>
                            <span className="bg-muted px-2 py-1 rounded">₹{account.price}</span>
                            <span className="bg-muted px-2 py-1 rounded flex items-center gap-1">
                              <Key className="h-3 w-3" /> {account.loginType}
                            </span>
                            <span className="bg-muted px-2 py-1 rounded">Seller: {account.sellerName}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/account/${account.id}`} target="_blank">
                            <Button variant="ghost" size="icon" title="Preview"><ExternalLink className="h-4 w-4" /></Button>
                          </Link>
                        </div>
                      </div>

                      <div className="flex gap-3 mt-6 pt-4 border-t border-border">
                        {!account.isVerified && (
                          <Button 
                            onClick={() => handleVerify(account.id)} 
                            disabled={processingId === account.id}
                            className="flex-1 bg-primary hover:bg-primary/90 glow-green"
                          >
                            <CheckCircle className="h-4 w-4 mr-2" /> Verify & Publish
                          </Button>
                        )}
                        <Button 
                          onClick={() => handleDelete(account.id)} 
                          disabled={processingId === account.id}
                          variant="destructive" 
                          className="flex-1"
                        >
                          <Trash2 className="h-4 w-4 mr-2" /> Sold / Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {accounts.length === 0 && (
              <div className="text-center py-20 bg-card rounded-xl border border-dashed border-border">
                <p className="text-muted-foreground">No accounts found in the database.</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
