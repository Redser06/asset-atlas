import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { FileText, Upload, Trash2, ExternalLink, Calendar } from "lucide-react";

interface AssetDocument {
  id: string;
  asset_id: string;
  name: string;
  file_path: string;
  expiry_date: string | null;
}

interface AssetDocProps {
  assetId: string;
  initialDocs: AssetDocument[];
  onSaved: () => void;
}

export function AssetDocVault({ assetId, initialDocs, onSaved }: AssetDocProps) {
  const [docs, setDocs] = useState(initialDocs);
  const [uploading, setUploading] = useState(false);
  const [newDocName, setNewDocName] = useState("");
  const [newDocExpiry, setNewDocExpiry] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim()) return;
    setUploading(true);
    
    // Mock upload logic - in a real app, this integrates with Supabase Storage
    const mockDoc = {
      id: crypto.randomUUID(),
      asset_id: assetId,
      name: newDocName,
      file_path: `manuals/${assetId}/${crypto.randomUUID()}.pdf`,
      expiry_date: newDocExpiry || null,
    };

    try {
      // Simulate DB insert
      await new Promise(resolve => setTimeout(resolve, 800));
      setDocs([...docs, mockDoc]);
      toast.success("Document secured in vault");
      setNewDocName("");
      setNewDocExpiry("");
      onSaved();
    } catch (err) {
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const removeDoc = async (id: string) => {
    if (!confirm("Remove this document from the vault?")) return;
    setDocs(docs.filter(d => d.id !== id));
    toast.success("Document removed");
    onSaved();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">Document Vault</h3>
          <p className="text-sm text-muted-foreground">Warranties, manuals, and certificates.</p>
        </div>
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <FileText className="h-4 w-4" />
        </div>
      </div>

      <form onSubmit={handleUpload} className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-4 rounded-2xl border border-border/60 bg-card shadow-sm">
        <div className="sm:col-span-2 space-y-1.5">
          <Label>Document Name</Label>
          <Input 
            value={newDocName} 
            onChange={(e) => setNewDocName(e.target.value)} 
            placeholder="e.g. Boiler Warranty" 
          />
        </div>
        <div className="space-y-1.5">
          <Label>Expiry Date</Label>
          <Input 
            type="date" 
            value={newDocExpiry} 
            onChange={(e) => setNewDocExpiry(e.target.value)} 
          />
        </div>
        <div className="flex items-end">
          <Button className="w-full gap-2" disabled={uploading}>
            {uploading ? "Uploading..." : <><Upload className="h-4 w-4" /> Secure</>}
          </Button>
        </div>
      </form>

      <div className="grid grid-cols-1 gap-2">
        {docs.length > 0 ? docs.map(doc => (
          <div key={doc.id} className="group flex items-center justify-between p-3 rounded-xl border border-border/60 bg-card hover:border-primary/40 transition-all">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center text-muted-foreground">
                <FileText className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium">{doc.name}</p>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>Expires: {doc.expiry_date || "Infinite"}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                <ExternalLink className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-rose-600 hover:text-rose-700" onClick={() => removeDoc(doc.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )) : (
          <div className="py-12 text-center border-2 border-dashed rounded-2xl text-muted-foreground text-sm">
            No documents found for this asset.
          </div>
        )}
      </div>
    </div>
  );
}
