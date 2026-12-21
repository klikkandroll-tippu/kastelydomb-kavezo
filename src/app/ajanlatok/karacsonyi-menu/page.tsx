"use client";
import {useEffect,useMemo,useState} from "react";
import { CHRISTMAS_ORDER_DEADLINE_LABEL, CHRISTMAS_ORDER_CLOSED_MESSAGE, christmasOrderClosed, christmasCountdown } from "@/lib/christmas-order-deadline";
import Image from "next/image";
import Link from "next/link";
const fishSoupImage = "halaszle-pontyszelettel-kastelydomb.webp";
const products= [
  {id:"szarnyas",image:"szarnyas-tal-kastelydomb.webp",name:"Szárnyas tál",price:17000,description:"1 adag Cordon bleu; 1 adag szezámmagos rántott csirkemell; 1 adag vaslapon sült csirkemell; 1 adag gödöllői csirkerolád; vegyes köret (rizi-bizi és kemencés burgonya)."},
  {id:"malac",image:"malac-tal-kastelydomb.webp",name:"Malac tál",price:17000,description:"1 adag menyecske láb rántva (baconnel és sajttal töltött borda); 1 adag cigánypecsenye kakastaréjjal; 1 adag rántott sertésborda; 1 adag debreceni sertésrolád; vegyes köret (rizi-bizi és kemencés burgonya)."},
  {id:"vega",image:"vega-tal-kastelydomb.webp",name:"Vega tál",price:15000,description:"1 adag rántott trappista sajt; 1 adag sokmagvas bundában sült rántott camembert; 1 adag szezámmagos rántott karfiolrózsa; 1 adag kapros túróval töltött rántott gombafej; vegyes köret (rizi-bizi és kemencés burgonya)."},
  {id:"halaszle",image:fishSoupImage,name:"Halászlé pontyszelettel",price:3000,description:"Halászlé pontyszelettel. Igény szerint külön rendelhető hozzá belsőség."},
  {id:"belsoseg",image:fishSoupImage,name:"Plusz belsőség a halászléhez",price:1000,description:"Igény szerint rendelhető belsőség a pontyszeletes halászléhez."},
  {id:"ponty",image:"egyszemelyes-rantottponty-tal-kastelydomb.webp",name:"Egyszemélyes rántottponty-tál",price:4300,description:"1 adag rántott pontyszelet, majonézes burgonyasalátával."},
  {id:"hidegtal",image:"egyszemelyes-hidegtal-kastelydomb.webp",name:"Egyszemélyes hidegtál",price:8000,description:"Kaszinótojás (1 db); sonkatekercs (1 db); debreceni rolád (2 szelet); sajttal töltött csirkerolád (2 szelet); BBQ csirkecsíkok (3 db); fasírtgolyó (4 db); franciasaláta (1 adag)."},
  {id:"francia",image:"franciasalata-kastelydomb.webp",name:"Franciasaláta",price:600,description:"Franciasaláta. Önálló rendelés esetén minimum 5 adag ebből a fajtából.",salad:true},
  {id:"burgonya",image:"majonezes-burgonyasalata-kastelydomb.webp",name:"Majonézes burgonyasaláta",price:600,description:"Majonézes burgonyasaláta. Önálló rendelés esetén minimum 5 adag ebből a fajtából.",salad:true},
  {id:"kukorica",image:"majonezes-kukoricasalata-kastelydomb.webp",name:"Majonézes kukoricasaláta",price:600,description:"Majonézes kukoricasaláta. Önálló rendelés esetén minimum 5 adag ebből a fajtából.",salad:true},
  {id:"tojas",image:"majonezes-tojassalata-kastelydomb.webp",name:"Majonézes tojássaláta",price:600,description:"Majonézes tojássaláta. Önálló rendelés esetén minimum 5 adag ebből a fajtából.",salad:true},
];
const maxQuantity = 99;
const minSaladQuantity = 5;

function QuantityStepper({ product, quantity, onChange }: {
  product: (typeof products)[number];
  quantity: number;
  onChange: (quantity: number) => void;
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const inputId = `christmas-quantity-${product.id}`;
  const minQuantity = product.salad ? minSaladQuantity : 1;

  function setQuantity(value: number) {
    const whole = Math.trunc(value);
    onChange(whole > 0 ? Math.min(maxQuantity, Math.max(minQuantity, whole)) : 0);
  }

  function stepQuantity(direction: -1 | 1) {
    setDraft(null);
    const next = quantity + direction;
    setQuantity(direction === -1 && next < minQuantity ? 0 : next);
  }

  return (
    <div className="christmas-quantity">
      <div className="christmas-quantity-row">
        <div className="christmas-quantity-stepper">
          <button
            type="button"
            aria-label={`Mennyiség csökkentése – ${product.name}`}
            disabled={quantity === 0}
            onClick={() => stepQuantity(-1)}
          >−</button>
          <input
            id={inputId}
            aria-label={`${product.name} – Mennyiség (adag)`}
            aria-describedby={product.salad ? `${inputId}-minimum` : undefined}
            type="number"
            inputMode="numeric"
            min={0}
            max={maxQuantity}
            value={draft ?? quantity}
            onChange={(event) => {
              setDraft(event.currentTarget.value);
              setQuantity(Number(event.currentTarget.value));
            }}
            onBlur={() => setDraft(null)}
            onKeyDown={(event) => {
              if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                event.preventDefault();
                stepQuantity(event.key === "ArrowUp" ? 1 : -1);
              }
              if (event.key === "Enter") {
                event.preventDefault();
                event.currentTarget.blur();
              }
            }}
          />
          <button
            type="button"
            aria-label={`Mennyiség növelése – ${product.name}`}
            disabled={quantity === maxQuantity}
            onClick={() => stepQuantity(1)}
          >+</button>
        </div>
        <label htmlFor={inputId}>Mennyiség (adag)</label>
      </div>
      {product.salad && (
        <small id={`${inputId}-minimum`} className="min-label">
          Minimum {minSaladQuantity} adag rendelhető
        </small>
      )}
    </div>
  );
}

function ChristmasDeadline({ now, closed }: { now: number | null; closed: boolean }) {
  const values = now === null ? null : christmasCountdown(now);
  return <div className="christmas-deadline">
    <div className="christmas-deadline-copy">
      <span className="christmas-deadline-label">Rendelési időszak vége</span>
      <strong><time dateTime="2026-12-22T20:00:00+01:00">{CHRISTMAS_ORDER_DEADLINE_LABEL}</time></strong>
      {closed && <p role="status">{CHRISTMAS_ORDER_CLOSED_MESSAGE}</p>}
    </div>
    {!closed && <div className="christmas-countdown" role="timer" aria-label="A rendelési határidőig hátralévő idő">
      {["nap", "óra", "perc", "másodperc"].map((label, index) => <div key={label} className="christmas-countdown-unit">
        <strong>{values === null ? "–" : String(values[index]).padStart(2, "0")}</strong><span>{label}</span>
      </div>)}
    </div>}
  </div>;
}

const ft=(n:number)=>new Intl.NumberFormat("hu-HU").format(n)+" Ft";
export default function Christmas(){
  const [now, setNow] = useState<number | null>(null);
  const [serverClosed, setServerClosed] = useState(false);
  useEffect(() => {
    const update = () => setNow(Date.now());
    const initial = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 250);
    window.addEventListener("focus", update);
    return () => { window.clearTimeout(initial); window.clearInterval(interval); window.removeEventListener("focus", update); };
  }, []);
  const closed = serverClosed || (now !== null && christmasOrderClosed(now));
  const [qty,setQty]=useState<Record<string,number>>({});const [requestId]=useState(()=>crypto.randomUUID());const [name,setName]=useState("");const [email,setEmail]=useState("");const [phone,setPhone]=useState("");const [method,setMethod]=useState("Személyes átvétel");const [payment,setPayment]=useState("Készpénz");const [town,setTown]=useState("");const [street,setStreet]=useState("");const [house,setHouse]=useState("");const [unit,setUnit]=useState("");const [intercom,setIntercom]=useState("");const address=[town,street,house,unit,intercom&&"Kaputelefon: "+intercom].filter(Boolean).join(", ");const [note,setNote]=useState("");const [consent,setConsent]=useState(false);const [status,setStatus]=useState("");const [sending,setSending]=useState(false);const saladValid=products.every(p=>!p.salad||!qty[p.id]||qty[p.id]>=minSaladQuantity);const total=useMemo(()=>products.reduce((s,p)=>s+(qty[p.id]||0)*p.price,0),[qty]);const selected=products.filter(p=>(qty[p.id]||0)>0);const valid=now!==null&&!closed&&total>0&&saladValid&&(qty.belsoseg||0)<=(qty.halaszle||0)&&name.trim()&&email.includes("@")&&phone.trim()&&consent&&(method!=="Kiszállítás"||(town&&street.trim()&&house.trim()));async function submit(e:React.FormEvent){e.preventDefault();if(christmasOrderClosed()){setServerClosed(true);setStatus(CHRISTMAS_ORDER_CLOSED_MESSAGE);return;}if(!valid||sending)return;setSending(true);setStatus("");try{const r=await fetch("/api/karacsonyi-rendeles",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({request_id:requestId,items:selected.map(p=>({id:p.id,quantity:qty[p.id]})),name,email,phone,method,payment,address:method==="Kiszállítás"?{town,street,house,unit,intercom}:null,note,consent})});const data=await r.json();if(r.status===410)setServerClosed(true);if(!r.ok)throw new Error(data.error||"A rendelés küldése sikertelen.");setStatus("Rendelési igényét elküldtük. Az étterem külön visszaigazolja a rendelést. Azonosító: "+data.orderId);}catch(e){setStatus(e instanceof Error?e.message:"Küldési hiba. Kérjük, próbálja újra.");}finally{setSending(false)}}const field={display:"block",width:"100%",padding:12,borderRadius:8,border:"1px solid #cabfad",marginTop:6,marginBottom:14} as const;return <main className="christmas-page"><header className="christmas-header"><div className="christmas-header-inner"><Link href="/"><img src="/images/kastelydomb-logo.png" alt="Kastélydomb Kávézó és Étterem" className="christmas-logo"/></Link><Link href="/ajanlatok" className="christmas-back"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg><span>Vissza az ajánlatokhoz</span></Link><div className="christmas-header-actions"><a className="christmas-cart" href="#rendeles-osszesito" aria-label={"Kosárérték: "+ft(total)}><svg aria-hidden="true" width="21" height="21" viewBox="0 0 348 348" fill="currentColor"><path fillRule="evenodd" d="M14 166 L15 174 L20 181 L35 185 L67 306 L74 314 L85 319 L263 319 L272 315 L279 308 L283 298 L312 185 L326 182 L333 173 L331 160 L323 154 L284 154 L284 165 L279 177 L265 188 L250 190 L239 186 L229 177 L216 154 L131 154 L119 176 L110 185 L101 189 L90 190 L80 187 L69 178 L63 165 L64 154 L25 154 L18 158 Z M247 211 L253 213 L257 218 L257 290 L250 297 L243 296 L238 289 L238 219 L242 213 Z M198 211 L204 213 L208 219 L208 289 L201 297 L195 297 L189 290 L189 218 Z M149 211 L153 212 L159 221 L158 291 L152 297 L146 297 L140 291 L140 218 L145 212 Z M99 211 L104 212 L109 218 L109 291 L103 297 L95 296 L90 289 L90 220 Z M191 48 L184 55 L183 66 L233 154 L245 172 L249 174 L263 172 L269 163 L268 153 L214 59 L202 47 Z M158 49 L145 47 L135 56 L79 154 L79 165 L86 173 L98 174 L102 172 L112 158 L164 67 L164 57 Z"/></svg><span>Kosárérték</span><strong>{ft(total)}</strong></a><a className="christmas-call" href="tel:+36707765748" aria-label="Telefonhívás: 06 70 776 57 48"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.69 2.8a2 2 0 0 1-.45 2.1L9.1 10.8a16 16 0 0 0 4.1 4.1l1.2-1.24a2 2 0 0 1 2.1-.45c.9.33 1.84.56 2.8.69a2 2 0 0 1 1.7 2.1Z"/></svg><span>Telefonhívás</span></a></div></div></header><section className="christmas-hero"><div className="christmas-wrap"><span className="christmas-tag">KASTÉLYDOMB · VÁRPALOTA</span><h1>Karácsonyi ételek rendelése</h1><p>Mi főzünk, Ön csak tálal! Válassza ki ünnepi ételeinket.</p><ChristmasDeadline now={now} closed={closed}/></div></section><div className="christmas-wrap christmas-content" id="rendeles"><form onSubmit={submit}><fieldset disabled={now===null||closed} className="christmas-order-fieldset"><section className="christmas-panel"><h2>1. Étel rendelés</h2><div className="christmas-products">{products.map(p=><div key={p.id} className="christmas-food-card">
  {p.image && (
    <Image
      className="christmas-food-image"
      src={`/images/karacsonyi-menu/${p.image}`}
      alt={`${p.name} – illusztráció`}
      width={1120}
      height={840}
      sizes="(max-width: 600px) calc(100vw - 78px), (max-width: 900px) calc(50vw - 55px), (max-width: 1188px) calc(33.33vw - 44px), 352px"
    />
  )}
  <strong className="food-title">{p.name}</strong><p className="food-description">{p.description}</p><p style={{margin:"10px 0",color:"#7a5a34"}}>{ft(p.price)} / adag</p><QuantityStepper
    product={p}
    quantity={qty[p.id] || 0}
    onChange={(quantity) => setQty((current) => ({ ...current, [p.id]: quantity }))}
  /></div>)}</div><p style={{fontSize:14,color:(qty.belsoseg||0)>(qty.halaszle||0)?"#a52d23":"#64584d"}}>A plusz belsőség adagonként választható halászléhez; mennyisége nem haladhatja meg a halászléadagok számát.</p></section><section className="christmas-panel"><h2>2. Megrendelő adatai</h2><label>Név *<input style={field} required value={name} onChange={e=>setName(e.target.value)}/></label><label>E-mail *<input style={field} type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Telefonszám *<input style={field} type="tel" required value={phone} onChange={e=>setPhone(e.target.value)}/></label></section><section className="christmas-panel"><h2>3. Átvétel módja</h2><p className="christmas-date-notice">Átvétel vagy kiszállítás napja: <strong>2026. december 24.</strong></p><div className="christmas-options">{["Személyes átvétel","Kiszállítás"].map(v=><label key={v} className={"christmas-choice "+(method===v?"selected":"")}><input type="radio" name="method" checked={method===v} onChange={()=>setMethod(v)}/>{v}</label>)}</div>{method==="Kiszállítás"&&<div className="christmas-address"><label>Település *<select style={field} required value={town} onChange={e=>setTown(e.target.value)}><option value="">Válasszon...</option><option>Várpalota</option><option>Inota</option><option>Pétfürdő</option></select></label><label>Utca neve *<input style={field} required value={street} onChange={e=>setStreet(e.target.value)}/></label><label>Házszám *<input style={field} required value={house} onChange={e=>setHouse(e.target.value)}/></label><label>Emelet / ajtó<input style={field} value={unit} onChange={e=>setUnit(e.target.value)}/></label><label>Kaputelefon<input style={field} value={intercom} onChange={e=>setIntercom(e.target.value)}/></label></div>}</section><section className="christmas-panel"><h2>4. Fizetés módja</h2><div className="christmas-options">{["Készpénz","Bankkártya","SZÉP-kártya"].map(v=><label key={v} className={"christmas-choice "+(payment===v?"selected":"")}><input type="radio" name="payment" checked={payment===v} onChange={()=>setPayment(v)}/>{v}</label>)}</div></section><section className="christmas-panel"><h2>5. Megjegyzés</h2><label>Megjegyzés<textarea style={field} rows={3} value={note} onChange={e=>setNote(e.target.value)}/></label></section><section className="christmas-recap" id="rendeles-osszesito"><h2>6. Rendelés összesítése</h2><div className="christmas-customer-summary"><h3>Megrendelő adatai</h3><p><strong>Név:</strong> {name||"–"}</p><p><strong>Telefonszám:</strong> {phone||"–"}</p><p><strong>E-mail:</strong> {email||"–"}</p><p><strong>Átvétel módja:</strong> {method}</p><p><strong>Fizetés módja:</strong> {payment}</p>{method==="Kiszállítás"&&<p><strong>Szállítási cím:</strong> {address||"–"}</p>}</div><div className="christmas-items-summary"><h3>Megrendelt ételek</h3>{selected.length===0?<p>Még nem választott ételt.</p>:selected.map(p=><div className="christmas-item-line" key={p.id}><span>{p.name} <small>· {qty[p.id]} adag</small></span><strong>{ft(qty[p.id]*p.price)}</strong></div>)}</div><div className="christmas-total-line"><span>Összesen</span><strong>{ft(total)}</strong></div><div className="christmas-summary-consent"><label style={{display:"block",margin:"24px 0"}}><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Megismertem az <a className="christmas-privacy-link" href="/adatkezelesi-tajekoztato" target="_blank" rel="noopener noreferrer">adatkezelési tájékoztatót</a>, és hozzájárulok az adataim kezeléséhez. *</label></div><button disabled={!valid||sending} style={{border:0,borderRadius:40,background:valid?"#493329":"#aaa",color:"white",padding:"16px 30px",cursor:valid?"pointer":"not-allowed",fontWeight:700}}>{closed?"Rendelési időszak lezárult":sending?"Küldés...":"Rendelési igény elküldése"}</button>{closed&&<p className="christmas-closed-note">{CHRISTMAS_ORDER_CLOSED_MESSAGE}</p>}{status&&<p role="status" style={{padding:16,background:"#f1e9dc",color:"#493329",marginTop:20}}>{status}</p>}</section></fieldset></form></div><style jsx global>{`@import url("https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;500;600;700&family=Poppins:wght@400;500;600;700&family=Satisfy&display=swap");.christmas-page{--brown:#493329;--gold:#c99b2f;--cream:#fcfaf6;--sand:#f1e9dc;--line:#e8dfd4;font-family:"Open Sans",Arial,sans-serif;background:var(--cream);min-height:100vh;color:#30241d}.christmas-header{background:white;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}.christmas-header-inner{max-width:1150px;margin:auto;min-height:80px;padding:8px 20px;display:flex;align-items:center;justify-content:space-between;gap:15px}.christmas-logo{width:156px;height:65px;object-fit:contain}.christmas-back{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 15px;background:#fff;border:1px solid #cdbda6;border-radius:12px;font-size:13px;font-weight:700;color:#493329;white-space:nowrap;transition:background .2s}.christmas-back:hover{background:#f8f1e5}.christmas-back svg{flex-shrink:0}.christmas-pill{background:#493329;color:white;border-radius:99px;padding:13px 20px;font-size:13px;font-weight:700;text-decoration:none}.christmas-hero{background:linear-gradient(90deg,#21150fe8,#21150f9c),url("/images/etterem-belso.webp") center/cover;color:white;padding:70px 0}.christmas-wrap{width:min(1150px,calc(100% - 38px));margin:auto}.christmas-tag{color:#e2bc72;letter-spacing:.18em;font-size:12px;font-weight:700}.christmas-hero h1{font-family:"Satisfy",cursive;font-weight:400}.christmas-content h2{font-family:"Poppins","Open Sans",Arial,sans-serif;font-weight:700;letter-spacing:-.025em}.christmas-hero h1{font-size:clamp(42px,7vw,72px);margin:12px 0}.christmas-hero p{line-height:1.8;max-width:640px}.christmas-content{padding:48px 0 90px}.christmas-content h2{font-size:clamp(20px,2.5vw,25px);line-height:1.4;margin:0 0 20px}.christmas-products{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.christmas-food-card{background:#fff;border:1px solid var(--line);box-shadow:0 6px 22px #30241d0a;border-radius:16px;padding:23px;display:flex;flex-direction:column}.food-title{font:700 18px/1.45 "Poppins",sans-serif}.food-description{font-size:13px;line-height:1.7;color:#6b5f56;flex:1;margin:10px 0}.min-label{font-size:11px;color:#805b29}.christmas-content input,.christmas-content select,.christmas-content textarea{font-family:inherit}.christmas-recap{background:#493329;color:white;border-radius:17px;padding:25px;margin-top:25px}.christmas-recap button{background:#dfbd79!important;color:#2b1c13!important}.christmas-recap button:disabled{opacity:.55}.christmas-content form>label{display:block;max-width:680px;font-weight:600;font-size:13px}.christmas-content form>label>input:not([type=checkbox]),.christmas-content form>label>select,.christmas-content form>label>textarea{background:white}@media(max-width:900px){.christmas-products{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.christmas-products{grid-template-columns:1fr}.christmas-header-inner{min-height:67px}.christmas-logo{width:120px;height:52px}.christmas-pill{display:none}.christmas-hero{padding:46px 0}.christmas-content h2{font-size:21px}}.christmas-panel{background:white;border:1px solid #e8dfd4;border-radius:17px;box-shadow:0 8px 32px #30241d0b;padding:25px;margin-bottom:22px}.christmas-panel h2{margin:0 0 20px}.christmas-food-card{overflow:hidden;padding:0}.christmas-food-image{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;background:#f1e9dc;border-bottom:1px solid #e8dfd4}.christmas-food-card>.food-title,.christmas-food-card>.food-description,.christmas-food-card>p{margin-left:18px!important;margin-right:18px!important}.christmas-food-card>.food-title{display:block;margin-top:24px!important;margin-bottom:9px!important;line-height:1.5}
.christmas-quantity{margin:0 18px 17px}
.christmas-quantity-row{display:flex;align-items:center;gap:10px}
.christmas-quantity-row label{font-size:13px;font-weight:600;line-height:1.35}
.christmas-quantity-stepper{
  display:inline-grid;
  grid-template-columns:34px 38px 34px;
  flex:none;
  align-items:stretch;
  border:1px solid #d6cabe;
  border-radius:10px;
  overflow:hidden;
  color:#30241d;
}
.christmas-quantity-stepper button,.christmas-quantity-stepper input{
  height:36px;
  min-width:0;
  width:100%;
  margin:0;
  padding:0;
  border:none;
  color:inherit;
  text-align:center;
}
.christmas-quantity-stepper button{background:#f8f2e8;cursor:pointer;font-family:inherit;font-size:19px;font-weight:500;line-height:1}
.christmas-quantity-stepper button:hover:enabled{background:#f1e1c5}
.christmas-quantity-stepper button:disabled{color:#817469;cursor:default}
.christmas-quantity-stepper input{background:#fff;font-size:14px;font-weight:700;appearance:textfield}
.christmas-quantity-stepper input::-webkit-inner-spin-button,
.christmas-quantity-stepper input::-webkit-outer-spin-button{appearance:none;margin:0}
.christmas-quantity-stepper :focus-visible{outline:2px solid #805b29;outline-offset:-3px}
.christmas-quantity .min-label{display:block;margin-top:6px}
@media(max-width:360px){
  .christmas-quantity{margin-inline:12px}
  .christmas-quantity-row{gap:8px}
  .christmas-quantity-row label{font-size:12px}
}
.christmas-options{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px}.christmas-choice{display:flex;gap:10px;align-items:center;padding:15px;border:1px solid #d6cabe;border-radius:12px;cursor:pointer;font-size:13px;font-weight:700}.christmas-choice.selected{background:#fff8e8;border-color:#c99b2f;box-shadow:0 0 0 1px #c99b2f}.christmas-choice input{accent-color:#694527}.christmas-address{border-top:1px solid #e8dfd4;margin-top:20px;padding-top:20px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 18px}.christmas-address label{font-size:13px;font-weight:700}.christmas-customer-summary{border-radius:12px;background:#ffffff18;padding:18px;margin:12px 0 22px}.christmas-customer-summary p{font-size:13px;line-height:1.6;overflow-wrap:anywhere}.christmas-customer-summary h3{margin-top:0;font-size:17px;font-family:Poppins,sans-serif}@media(max-width:600px){.christmas-address{grid-template-columns:1fr}.christmas-panel{padding:18px}}.christmas-header-actions{display:flex;align-items:center;gap:10px}.christmas-call{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:10px 16px;border:1px solid #c9a66b;border-radius:12px;background:white;color:#493329!important;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap;min-height:43px}.christmas-call:hover{background:#f8f1e5}.christmas-cart{background:#493329;color:white!important;border-radius:12px;padding:9px 15px;display:inline-flex;align-items:center;gap:10px;text-decoration:none;white-space:nowrap;font-size:12px;font-weight:600}.christmas-cart strong{font-size:15px}.christmas-cart svg,.christmas-call svg{flex-shrink:0}.christmas-date-notice{padding:14px 17px;background:#f8f1e5;border-left:4px solid #c99b2f;border-radius:8px;margin:0 0 20px;color:#493329;font-size:14px;line-height:1.65}.christmas-recap{scroll-margin-top:105px}.christmas-recap h2{margin:0 0 24px}.christmas-customer-summary{padding:22px 24px;margin:0 0 27px}.christmas-customer-summary h3{margin:0 0 20px;padding-bottom:13px;border-bottom:1px solid #ffffff33}.christmas-customer-summary p{display:grid;grid-template-columns:145px minmax(0,1fr);gap:14px;margin:0;padding:10px 0;border-bottom:1px solid #ffffff20}.christmas-customer-summary p:last-child{border-bottom:0}.christmas-items-summary{padding:4px 0 14px}.christmas-items-summary h3{font:700 17px Poppins,sans-serif;margin:0 0 15px}.christmas-item-line{display:flex;align-items:baseline;justify-content:space-between;gap:18px;padding:13px 0;border-bottom:1px solid #ffffff2e;font-size:13px;line-height:1.6}.christmas-item-line small{color:#e1cbb6}.christmas-item-line strong{white-space:nowrap}.christmas-total-line{display:flex;justify-content:space-between;align-items:center;gap:15px;padding:23px 0 12px;border-top:1px solid #ffffff66;margin-top:9px;font-weight:700}.christmas-total-line strong{font-size:26px}.christmas-confirmation-notice{border-left:3px solid #dfbd79;padding:12px 16px;margin:15px 0 20px;background:#ffffff15;font-size:13px;line-height:1.7}.christmas-recap button{display:inline-flex;justify-content:center;align-items:center}@media(max-width:600px){.christmas-header-actions{gap:6px}.christmas-call{padding:10px 9px}.christmas-cart{padding:9px 10px;gap:6px}.christmas-cart>span:nth-child(2){display:none}.christmas-customer-summary p{grid-template-columns:1fr;gap:4px}.christmas-item-line{align-items:flex-start}.christmas-item-line strong{font-size:12px}}.christmas-privacy-link{display:inline;color:#493329!important;background:transparent;padding:0;border-radius:0;text-decoration:underline;text-underline-offset:3px;font-weight:700;line-height:1.5}.christmas-privacy-link:hover,.christmas-privacy-link:focus-visible{color:#805b29!important;outline:2px solid #c99b2f;outline-offset:2px}.christmas-summary-consent{margin:16px 0 20px;padding:14px 16px;background:#ffffff14;border:1px solid #ffffff3d;border-radius:10px;line-height:1.65}.christmas-summary-consent label{display:flex!important;gap:12px;align-items:flex-start;margin:0!important;font-size:13px}.christmas-summary-consent input{margin-top:4px;accent-color:#dfbd79;flex-shrink:0}.christmas-summary-consent .christmas-privacy-link{color:#fff!important;text-decoration:underline}.christmas-summary-consent .christmas-privacy-link:hover{color:#dfbd79!important}
.christmas-deadline{display:flex;align-items:center;justify-content:space-between;gap:24px;padding:22px 26px;margin-top:30px;max-width:760px;background:#741e27;color:#fff;border:1px solid #e4c982;border-radius:16px;box-shadow:0 12px 30px #170e0a55}
.christmas-deadline-copy{flex:1;min-width:0}.christmas-deadline-label{display:block;color:#ffe1a0;font-size:13px;font-weight:700;margin-bottom:6px;letter-spacing:.025em}
.christmas-deadline-copy>strong{display:block;font:700 clamp(17px,2.4vw,23px)/1.4 "Poppins","Open Sans",sans-serif}.christmas-deadline-copy p{margin:8px 0 0;line-height:1.55;font-size:14px}
.christmas-countdown{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;flex-shrink:0}.christmas-countdown-unit{min-width:54px;padding:9px 5px 8px;text-align:center;border-radius:8px;background:#fff9ed;color:#412822}
.christmas-countdown-unit strong{display:block;font:700 29px/1.1 "Poppins","Open Sans",sans-serif;font-variant-numeric:tabular-nums}.christmas-countdown-unit span{display:block;font-size:10px;font-weight:600;margin-top:4px}
.christmas-order-fieldset{min-width:0;border:0;padding:0;margin:0}.christmas-order-fieldset:disabled input,.christmas-order-fieldset:disabled select,.christmas-order-fieldset:disabled textarea,.christmas-order-fieldset:disabled button,.christmas-order-fieldset:disabled .christmas-choice{cursor:not-allowed}.christmas-closed-note{color:#fff4d8;font-size:14px;font-weight:600;margin:14px 0 0;line-height:1.5}
@media(max-width:600px){.christmas-deadline{flex-direction:column;align-items:stretch;padding:17px 15px;gap:14px;margin-top:22px}.christmas-countdown{width:100%;gap:6px}.christmas-countdown-unit{min-width:0}.christmas-countdown-unit strong{font-size:27px}}
`}</style></main>}
