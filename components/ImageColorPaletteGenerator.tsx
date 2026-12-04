"use client";
import { useState } from "react";

type Color = { hex: string; rgb: string; count: number };
function hex(n: number) { return n.toString(16).padStart(2, "0").toUpperCase(); }

export default function ImageColorPaletteGenerator() {
  const [colors, setColors] = useState<Color[]>([]);
  const [name, setName] = useState("");
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [busy, setBusy] = useState(false);

  async function processFile(file?: File) {
    setError(""); setColors([]); setCopied("");
    if (preview) URL.revokeObjectURL(preview);
    setPreview("");
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) { setError("Choose a JPG, PNG or WebP image."); return; }
    if (file.size > 25 * 1024 * 1024) { setError("The image must be 25 MB or smaller."); return; }
    setBusy(true);
    const url = URL.createObjectURL(file);
    try {
      const img = new Image(); img.src = url; await img.decode();
      const scale = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("This browser could not prepare the image.");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const step = Math.max(1, Math.floor(Math.sqrt((canvas.width * canvas.height) / 180000)));
      const buckets = new Map<string, { r:number; g:number; b:number; count:number }>();
      for (let y=0; y<canvas.height; y+=step) for (let x=0; x<canvas.width; x+=step) {
        const i=(y*canvas.width+x)*4; if(data[i+3]<128) continue;
        const r=Math.min(255,Math.round(data[i]/16)*16), g=Math.min(255,Math.round(data[i+1]/16)*16), b=Math.min(255,Math.round(data[i+2]/16)*16);
        const key=[r,g,b].join(",");
        const old=buckets.get(key); if(old) old.count++; else buckets.set(key,{r,g,b,count:1});
      }
      const result=Array.from(buckets.values()).sort((a,b)=>b.count-a.count).slice(0,8).map(c=>({
        hex:"#"+hex(c.r)+hex(c.g)+hex(c.b), rgb:"rgb("+c.r+", "+c.g+", "+c.b+")", count:c.count
      }));
      if(!result.length) throw new Error("No visible colors were found in this image.");
      setColors(result); setName(file.name); setPreview(url);
    } catch(e) { URL.revokeObjectURL(url); setError(e instanceof Error ? e.message : "Could not read this image."); }
    finally { setBusy(false); }
  }

  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); setCopied(value); }
    catch { setError("Clipboard access was blocked. You can select the HEX value and copy it manually."); }
  }

  return <section id="color-palette-generator" aria-label="Image color palette generator" style={{maxWidth:860,margin:"28px auto",padding:22,border:"1px solid #dce8df",borderRadius:16,background:"#fff",boxShadow:"0 12px 34px #163a200b",color:"#203329"}}>
    <p style={{margin:"0 0 16px",color:"#397252",fontSize:12,fontWeight:800,letterSpacing:1.5}}>FREE IMAGE COLOR PALETTE GENERATOR</p>
    <label style={{display:"block",padding:22,border:"2px dashed #b9d2c1",borderRadius:12,textAlign:"center",cursor:"pointer",background:"#f7fbf8"}}>
      <strong>Choose an image to extract its colors</strong>
      <span style={{display:"block",marginTop:6,color:"#63766a",fontSize:13}}>JPG, PNG or WebP · Maximum 25 MB · Processed in your browser</span>
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>processFile(e.target.files?.[0])} style={{display:"block",margin:"16px auto 0",maxWidth:"100%"}}/>
    </label>
    {error && <p role="alert" style={{color:"#a12d2d",background:"#fff1f0",padding:12,borderRadius:8}}>{error}</p>}
    {busy && <p role="status" style={{color:"#397252"}}>Analyzing image colors…</p>}
    {colors.length>0 && <div style={{marginTop:22}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:10,flexWrap:"wrap"}}>
        <div><h2 style={{margin:0,fontSize:19}}>Extracted color palette</h2><p style={{margin:"4px 0 0",color:"#63766a",fontSize:13}}>{name}</p></div>
        <button type="button" onClick={()=>copy(colors.map(c=>c.hex).join("\n"))} style={{border:0,borderRadius:8,padding:"10px 14px",background:"#246b45",color:"#fff",fontWeight:700}}>Copy all HEX</button>
      </div>
      {preview && <img src={preview} alt="Selected image used to extract its palette" style={{display:"block",maxWidth:"100%",maxHeight:220,objectFit:"contain",margin:"16px auto",borderRadius:10}}/>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:12}}>
        {colors.map(c=><div key={c.hex} style={{overflow:"hidden",border:"1px solid #e0e9e2",borderRadius:10}}>
          <div style={{height:74,background:c.hex}}/>
          <div style={{padding:10}}><strong>{c.hex}</strong><p style={{margin:"3px 0 9px",fontSize:12,color:"#63766a"}}>{c.rgb}</p>
            <button type="button" onClick={()=>copy(c.hex)} style={{width:"100%",padding:8,border:"1px solid #cbdccf",borderRadius:7,background:"#fff",color:"#244b34",fontWeight:700}}>{copied===c.hex?"Copied":"Copy HEX"}</button>
          </div>
        </div>)}
      </div>
      <p style={{fontSize:12,color:"#63766a"}}>Swatches are approximate representatives of grouped pixel colors, not official brand-color identification.</p>
    </div>}
  </section>;
}
