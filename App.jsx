import { useState, useEffect, useCallback, useRef } from "react";
const LOGO = "data:image/png;base64,/9j/4AAQSkZJRgABAQAASABIAAD/4QBMRXhpZgAATU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAB9KADAAQAAAABAAAB9AAAAAD/7QA4UGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAAA4QklNBCUAAAAAABDUHYzZjwCyBOmACZjs+EJ+/8AAEQgB9AH0AwEiAAIRAQMRAf/EAB8AAAEFAQEBAQEBAAAAAAAAAAABAgMEBQYHCAkKC//EALUQAAIBAwMCBAMFBQQEAAABfQECAwAEEQUSITFBBhNRYQcicRQygZGhCCNCscEVUtHwJDNicoIJChYXGBkaJSYnKCkqNDU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6g4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2drh4uPk5ebn6Onq8fLz9PX29/j5+v/EAB8BAAMBAQEBAQEBAQEAAAAAAAABAgMEBQYHCAkKC//EALURAAIBAgQEAwQHBQQEAAECdwABAgMRBAUhMQYSQVEHYXETIjKBCBRCkaGxwQkjM1LwFWJy0QoWJDThJfEXGBkaJicoKSo1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoKDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uLj5OXm5+jp6vLz9PX29/j5+v/bAEMAAQEBAQEBAgEBAgMCAgIDBAMDAwMEBgQEBAQEBgcGBgYGBgYHBwcHBwcHBwgICAgICAkJCQkJCwsLCwsLCwsLC//bAEMBAgICAwMDBQMDBQsIBggLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLCwsLC//dAAQAIP/aAAwDAQACEQMRAD8A/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9D/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//0f8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//S/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9P/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//1P8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//V/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9b/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//1/8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Q/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9H/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//0v8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//T/gF2LRsWnUUGlkN2LRsWnUUBZDdi0bFp1FAWQ3YtBVRzTqQ9DQFkRnYOMUZT0/z+dJgs+0dSa9k0v4D+PdR0yPV7oWmnRSgGMX1zFbuwPIIR2DYPrionUjBXk7HThcDiMS3HD03K29lt6njmU9P8/nRlPT/P517d/wAKE8VZx/aWj/8Agxg/+Ko/4UH4qBwdS0b/AMGMP/xVZ/WaX8yO3+wcx/6B5fceI5T0/wA/nRlPT/P517j/AMKB8UAAnVNG5/6iEP8A8VSf8KC8T/8AQU0b/wAGEP8A8VR9ZpfzIP7AzH/nwzw/Ken+fzoynp/n869wPwA8YOCLO90u6l/hhhvoWkc+ijdyfavOdO8C+K9W8RHwpY2Mr6ghKvDtwy7eu7PQDuTgVUa1OV2pLQ562VYyk4xqUZJydlpu+y8zlcp6f5/OjKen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7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLsdvaje1NooC7Hb2o3tTaKAux29qN7U2igLs//T/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9T/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//1f8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//W/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9f/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//0P8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//R/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9L/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//0/8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//U/wA/+iiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooA//9X/AD/6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//1v8AP/ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP//Z";

const EMPLOYEES = ["JR Arias", "Matthew Curayag", "Israel Castellanos-Martinez", "Erik Preciado", "Danny Curayag"];
const JOB_TYPES = ["Service Call", "Emergency Call", "Hydro-Jetting", "Inspection", "New Installation", "Maintenance", "Office", "Taylor Farms Abbott", "Taylor Farms River Ranch", "Taylor Farms Schillings", "Taylor Farms Retail", "Taylor Farms Corporate", "Green Gate"];
const ADMIN_PIN = "1234";
const DAYS = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const JOB_COLORS = {"Emergency Call":"#ef4444","New Installation":"#3b82f6","Service Call":"#dc2626","Hydro-Jetting":"#06b6d4","Inspection":"#8b5cf6","Maintenance":"#eab308","Office":"#6b7280","Taylor Farms Abbott":"#22c55e","Taylor Farms River Ranch":"#16a34a","Taylor Farms Schillings":"#15803d","Taylor Farms Retail":"#14532d","Taylor Farms Corporate":"#4ade80","Green Gate":"#86efac"};

// Get Monday of current week
const getWeekStart = (offset = 0) => {
  const d = new Date();
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1 - day) + offset * 7;
  d.setDate(d.getDate() + diff);
  d.setHours(0,0,0,0);
  return d;
};
const weekKey = (monday) => monday.toISOString().slice(0,10);
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const fmtDay = (d) => d.toLocaleDateString("en-US",{month:"short",day:"numeric"});
const fmtWeekRange = (mon) => `${fmtDay(mon)} – ${fmtDay(addDays(mon,6))}`;

// ── PIN Modal ─────────────────────────────────────────────────
function PinModal({ title, onSuccess, onCancel }) {
  const [pin, setPin] = useState("");
  const [err, setErr] = useState(false);
  const press = (d) => {
    const next = (pin + d).slice(0,4);
    setPin(next); setErr(false);
    if (next.length === 4) {
      if (next === ADMIN_PIN) { onSuccess(); }
      else { setErr(true); setTimeout(()=>setPin(""),500); }
    }
  };
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.93)",zIndex:500,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div style={{background:"#111",border:"1px solid #1e1e1e",borderRadius:24,padding:"32px 28px",width:300,textAlign:"center"}}>
        <div style={{fontSize:32,marginBottom:10}}>🔒</div>
        <div style={{fontSize:15,fontWeight:700,color:"#fff",marginBottom:4}}>{title}</div>
        <div style={{fontSize:12,color:"#555",marginBottom:26}}>Enter admin PIN</div>
        <div style={{display:"flex",gap:14,justifyContent:"center",marginBottom:28}}>
          {[0,1,2,3].map(i=>(
            <div key={i} style={{width:14,height:14,borderRadius:"50%",background:pin.length>i?(err?"#ef4444":"#dc2626"):"#222",border:`2px solid ${pin.length>i?(err?"#ef4444":"#dc2626"):"#333"}`,transition:"all 0.15s"}}/>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:12}}>
          {[1,2,3,4,5,6,7,8,9].map(d=>(
            <button key={d} onClick={()=>press(String(d))} style={{padding:16,background:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:12,color:"#fff",fontSize:20,fontWeight:600,cursor:"pointer"}}>{d}</button>
          ))}
          <div/>
          <button onClick={()=>press("0")} style={{padding:16,background:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:12,color:"#fff",fontSize:20,fontWeight:600,cursor:"pointer"}}>0</button>
          <button onClick={()=>setPin(p=>p.slice(0,-1))} style={{padding:16,background:"#1a1a1a",border:"1px solid #2a2a2a",borderRadius:12,color:"#888",fontSize:16,cursor:"pointer"}}>⌫</button>
        </div>
        <button onClick={onCancel} style={{width:"100%",padding:12,background:"none",border:"1px solid #222",borderRadius:10,color:"#555",fontSize:13,cursor:"pointer",marginTop:4}}>Cancel</button>
      </div>
    </div>
  );
}

// ── Day Row inside a timecard ────────────────────────────────
function DayRow({ dayName, date, entry, onChange }) {
  const [open, setOpen] = useState(false);
  const hasData = entry.hours > 0;
  return (
    <div style={{borderBottom:"1px solid #111"}}>
      {/* Day header */}
      <div onClick={()=>setOpen(o=>!o)} style={{display:"flex",alignItems:"center",padding:"12px 16px",cursor:"pointer",gap:12,userSelect:"none"}}>
        <div style={{width:44,flexShrink:0}}>
          <div style={{fontSize:11,fontWeight:700,color:hasData?"#dc2626":"#444",textTransform:"uppercase",letterSpacing:"0.5px"}}>{dayName.slice(0,3)}</div>
          <div style={{fontSize:10,color:"#333"}}>{fmtDay(date)}</div>
        </div>
        <div style={{flex:1}}>
          {hasData ? (
            <div>
              <span style={{fontSize:13,fontWeight:600,color:"#fff"}}>{entry.hours}h</span>
              {entry.jobType && <span style={{fontSize:10,background:"#1a0a0a",border:`1px solid ${JOB_COLORS[entry.jobType]||"#dc2626"}44`,borderRadius:5,padding:"1px 7px",color:JOB_COLORS[entry.jobType]||"#dc2626",marginLeft:8,fontWeight:600}}>{entry.jobType}</span>}
              {entry.description && <div style={{fontSize:11,color:"#444",marginTop:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{entry.description}</div>}
            </div>
          ) : (
            <span style={{fontSize:12,color:"#333",fontStyle:"italic"}}>No hours logged</span>
          )}
        </div>
        <div style={{fontSize:12,color:"#333",flexShrink:0}}>{open?"▲":"▼"}</div>
      </div>

      {/* Expanded input */}
      {open && (
        <div style={{padding:"0 16px 16px",display:"flex",flexDirection:"column",gap:10,background:"#080808"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div>
              <label style={{fontSize:10,color:"#555",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.8px"}}>Hours Worked</label>
              <input type="number" min="0" max="24" step="0.5" value={entry.hours||""} onChange={e=>onChange({...entry,hours:parseFloat(e.target.value)||0})} placeholder="0" style={{width:"100%",background:"#0d0d0d",border:"1px solid #222",borderRadius:10,padding:"11px 12px",color:"#e8e8e8",fontSize:16,fontWeight:700,outline:"none",boxSizing:"border-box",textAlign:"center"}}/>
            </div>
            <div>
              <label style={{fontSize:10,color:"#555",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.8px"}}>Job Type</label>
              <select value={entry.jobType||JOB_TYPES[0]} onChange={e=>onChange({...entry,jobType:e.target.value})} style={{width:"100%",background:"#0d0d0d",border:"1px solid #222",borderRadius:10,padding:"11px 10px",color:"#e8e8e8",fontSize:12,outline:"none",cursor:"pointer",boxSizing:"border-box"}}>
                {JOB_TYPES.map(j=><option key={j}>{j}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label style={{fontSize:10,color:"#555",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.8px"}}>Customer / Address <span style={{color:"#333",textTransform:"none"}}>(optional)</span></label>
            <input value={entry.customerAddress||""} onChange={e=>onChange({...entry,customerAddress:e.target.value})} placeholder="e.g. Smith residence – 123 Main St" style={{width:"100%",background:"#0d0d0d",border:"1px solid #222",borderRadius:10,padding:"11px 12px",color:"#e8e8e8",fontSize:13,outline:"none",boxSizing:"border-box"}}/>
          </div>
          <div>
            <label style={{fontSize:10,color:"#555",display:"block",marginBottom:5,textTransform:"uppercase",letterSpacing:"0.8px"}}>Work Description <span style={{color:"#333",textTransform:"none"}}>(optional)</span></label>
            <textarea value={entry.description||""} onChange={e=>onChange({...entry,description:e.target.value})} rows={2} placeholder="What was done..." style={{width:"100%",background:"#0d0d0d",border:"1px solid #222",borderRadius:10,padding:"11px 12px",color:"#e8e8e8",fontSize:13,outline:"none",resize:"vertical",boxSizing:"border-box",fontFamily:"inherit",lineHeight:1.5}}/>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Timecard for one employee ────────────────────────────────
function Timecard({ employee, weekData, onChange, rates }) {
  const totalHours = DAYS.reduce((s,d)=>s+(weekData[d]?.hours||0), 0);
  const rate = rates[employee]||0;
  const pay = rate > 0 ? (totalHours * rate).toFixed(2) : null;
  const ot = totalHours > 40;
  const monday = weekData._monday ? new Date(weekData._monday) : getWeekStart();

  return (
    <div style={{background:"#0d0d0d",border:`1px solid ${ot?"#92400e":"#1e1e1e"}`,borderRadius:18,overflow:"hidden",marginBottom:16}}>
      {/* Card header */}
      <div style={{background:ot?"linear-gradient(135deg,#1a0d00,#110800)":"linear-gradient(135deg,#150000,#0d0000)",padding:"16px 18px",borderBottom:"1px solid #1a1a1a"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:15,fontWeight:800,color:"#fff",marginBottom:2}}>{employee}</div>
            <div style={{fontSize:11,color:"#444"}}>{fmtWeekRange(monday)}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:26,fontWeight:900,color:ot?"#fbbf24":"#dc2626",lineHeight:1,fontVariantNumeric:"tabular-nums"}}>{totalHours.toFixed(1)}<span style={{fontSize:14,fontWeight:600}}>h</span></div>
            {pay && <div style={{fontSize:13,color:"#4ade80",fontWeight:700,marginTop:2}}>${pay}</div>}
            {ot && <div style={{fontSize:10,color:"#fbbf24",marginTop:2}}>⚠ OVERTIME</div>}
          </div>
        </div>
        {/* Weekly bar */}
        <div style={{display:"flex",gap:3,marginTop:12}}>
          {DAYS.map((day,i)=>{
            const h = weekData[day]?.hours||0;
            const pct = Math.min(100,(h/12)*100);
            const isToday = new Date().toDateString() === addDays(monday,i).toDateString();
            return (
              <div key={day} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                <div style={{width:"100%",height:32,background:"#0a0a0a",borderRadius:4,overflow:"hidden",display:"flex",alignItems:"flex-end",border:`1px solid ${isToday?"#dc262644":"#111"}`}}>
                  <div style={{width:"100%",background:h>0?"#dc2626":"transparent",height:`${pct}%`,borderRadius:3,transition:"height 0.3s"}}/>
                </div>
                <div style={{fontSize:9,color:isToday?"#dc2626":"#333",fontWeight:isToday?700:400}}>{day.slice(0,1)}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Day rows */}
      {DAYS.map((day,i)=>(
        <DayRow key={day} dayName={day} date={addDays(monday,i)} entry={weekData[day]||{hours:0,jobType:JOB_TYPES[0],customerAddress:"",description:""}} onChange={v=>onChange(day,v)}/>
      ))}
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("cards");
  const [weekOffset, setWeekOffset] = useState(0);
  const [allData, setAllData] = useState({});
  const [rates, setRates] = useState({});
  const [pinModal, setPinModal] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [loading, setLoading] = useState(true);
  const saveTimer = useRef({});

  useEffect(() => {
    Promise.all([
      fetch("/api/entries").then(r => r.json()),
      fetch("/api/rates").then(r => r.json()),
    ]).then(([entries, ratesMap]) => {
      const data = {};
      for (const e of entries) {
        if (!data[e.employee]) data[e.employee] = {};
        if (!data[e.employee][e.weekKey]) data[e.employee][e.weekKey] = {};
        data[e.employee][e.weekKey][e.dayName] = {
          hours: e.hours,
          jobType: e.jobType || "",
          customerAddress: e.customerAddress || "",
          description: e.description || "",
        };
      }
      setAllData(data);
      setRates(ratesMap);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const saveEntry = useCallback((emp, wk, day, val) => {
    const key = `${emp}-${wk}-${day}`;
    clearTimeout(saveTimer.current[key]);
    saveTimer.current[key] = setTimeout(() => {
      fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employee: emp, weekKey: wk, dayName: day,
          hours: val.hours || 0, jobType: val.jobType || "",
          customerAddress: val.customerAddress || "", description: val.description || "",
        }),
      });
    }, 500);
  }, []);

  const saveRate = useCallback((emp, rate) => {
    const key = `rate-${emp}`;
    clearTimeout(saveTimer.current[key]);
    saveTimer.current[key] = setTimeout(() => {
      fetch("/api/rates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ employee: emp, rate }),
      });
    }, 500);
  }, []);

  const showToast = (msg,type="ok") => { setToast({msg,type}); setTimeout(()=>setToast(null),3000); };
  const requirePin = (title,cb) => setPinModal({title,onSuccess:()=>{setPinModal(null);cb();}});

  const monday = getWeekStart(weekOffset);
  const wKey = weekKey(monday);

  const getWeekData = (emp) => {
    const base = allData[emp]?.[wKey] || {};
    return { ...base, _monday: monday.toISOString() };
  };

  const updateDay = (emp, day, val) => {
    setAllData(prev => ({
      ...prev,
      [emp]: { ...(prev[emp]||{}), [wKey]: { ...(prev[emp]?.[wKey]||{}), [day]: val, _monday: monday.toISOString() } }
    }));
    saveEntry(emp, wKey, day, val);
  };

  const nowDate = new Date();
  const currentWKey = weekKey(getWeekStart(0));
  
  // Summary: collect all weeks
  const allEntries = [];
  EMPLOYEES.forEach(emp => {
    Object.entries(allData[emp]||{}).forEach(([wk,wdata])=>{
      DAYS.forEach(day => {
        const e = wdata[day];
        if (e && e.hours > 0) allEntries.push({emp, wk, day, ...e});
      });
    });
  });

  const currentWeekEntries = allEntries.filter(e=>e.wk===currentWKey);

  return (
    <div style={{minHeight:"100vh",background:"#000",fontFamily:"'DM Sans','Segoe UI',sans-serif",color:"#e8e8e8",paddingBottom:40}}>

      {/* Header */}
      <div style={{background:"#000",borderBottom:"1px solid #1a1a1a",padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 24px rgba(0,0,0,0.9)"}}>
        <img src={LOGO} alt="Plumbing Pros" style={{height:44,width:"auto",objectFit:"contain"}}/>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:12,fontWeight:600,color:"#fff"}}>{nowDate.toLocaleDateString("en-US",{weekday:"long"})}</div>
          <div style={{fontSize:10,color:"#444"}}>{nowDate.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",background:"#000",borderBottom:"1px solid #1a1a1a",padding:"0 16px"}}>
        {[["cards","📋 Time Cards"],["summary","📊 Summary"],["admin","⚙️ Admin"]].map(([id,label])=>(
          <button key={id} onClick={()=>setTab(id)} style={{background:"none",border:"none",padding:"13px 14px",fontSize:13,fontWeight:tab===id?700:400,color:tab===id?"#dc2626":"#555",cursor:"pointer",borderBottom:tab===id?"2px solid #dc2626":"2px solid transparent",marginBottom:-1,whiteSpace:"nowrap"}}>
            {label}
          </button>
        ))}
      </div>

      <div style={{padding:"16px",maxWidth:640,margin:"0 auto"}}>

        {loading ? (
          <div style={{textAlign:"center",padding:"60px 20px"}}>
            <div style={{fontSize:16,fontWeight:600,color:"#555"}}>Loading timecards...</div>
          </div>
        ) : (<>

        {/* TIME CARDS TAB */}
        {tab==="cards" && (
          <div>
            {/* Week navigator */}
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20,background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:14,padding:"12px 16px"}}>
              <button onClick={()=>setWeekOffset(o=>o-1)} style={{background:"none",border:"1px solid #222",borderRadius:10,padding:"8px 14px",color:"#888",cursor:"pointer",fontSize:16}}>‹</button>
              <div style={{textAlign:"center"}}>
                <div style={{fontSize:13,fontWeight:700,color:"#fff"}}>{fmtWeekRange(monday)}</div>
                <div style={{fontSize:11,color:weekOffset===0?"#dc2626":"#444",fontWeight:weekOffset===0?600:400}}>
                  {weekOffset===0?"Current Week":weekOffset===-1?"Last Week":`${Math.abs(weekOffset)} weeks ago`}
                </div>
              </div>
              <button onClick={()=>setWeekOffset(o=>Math.min(o+1,0))} style={{background:"none",border:"1px solid #222",borderRadius:10,padding:"8px 14px",color:weekOffset===0?"#333":"#888",cursor:weekOffset===0?"not-allowed":"pointer",fontSize:16}} disabled={weekOffset===0}>›</button>
            </div>

            {/* Employee timecards */}
            {EMPLOYEES.map(emp=>(
              <Timecard key={emp} employee={emp} weekData={getWeekData(emp)} onChange={(day,val)=>updateDay(emp,day,val)} rates={rates}/>
            ))}
          </div>
        )}

        {/* SUMMARY TAB */}
        {tab==="summary" && (
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            <div style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:14,padding:18}}>
              <div style={{fontSize:11,color:"#444",textTransform:"uppercase",letterSpacing:"1px",marginBottom:4}}>Current Week</div>
              <div style={{fontSize:12,color:"#555",marginBottom:18}}>{fmtWeekRange(getWeekStart(0))}</div>
              {EMPLOYEES.map(emp=>{
                const hrs = currentWeekEntries.filter(e=>e.emp===emp).reduce((s,e)=>s+e.hours,0);
                const pay = hrs*(rates[emp]||0);
                const ot = hrs>40;
                return (
                  <div key={emp} style={{marginBottom:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                      <div>
                        <div style={{fontSize:13,fontWeight:700,color:ot?"#fbbf24":"#fff"}}>{emp}</div>
                        {ot && <div style={{fontSize:10,color:"#fbbf24"}}>⚠ Overtime</div>}
                      </div>
                      <div style={{textAlign:"right"}}>
                        <span style={{fontSize:18,fontWeight:800,color:"#dc2626"}}>{hrs.toFixed(1)}h</span>
                        {rates[emp]>0 && <span style={{fontSize:12,color:"#4ade80",marginLeft:10,fontWeight:600}}>${pay.toFixed(2)}</span>}
                      </div>
                    </div>
                    <div style={{background:"#080808",borderRadius:6,height:6,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:6,background:ot?"linear-gradient(90deg,#dc2626,#fbbf24)":"linear-gradient(90deg,#dc2626,#ef4444)",width:`${Math.min(100,(hrs/60)*100)}%`,transition:"width 0.5s"}}/>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[
                {l:"This Week Hours", v:`${currentWeekEntries.reduce((s,e)=>s+e.hours,0).toFixed(1)}h`},
                {l:"This Week Pay", v:`$${currentWeekEntries.reduce((s,e)=>s+e.hours*(rates[e.emp]||0),0).toFixed(0)}`},
                {l:"All-Time Hours", v:`${allEntries.reduce((s,e)=>s+e.hours,0).toFixed(1)}h`},
                {l:"Employees", v:EMPLOYEES.length},
              ].map(({l,v})=>(
                <div key={l} style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:12,padding:16}}>
                  <div style={{fontSize:10,color:"#444",textTransform:"uppercase",letterSpacing:"0.8px",marginBottom:6}}>{l}</div>
                  <div style={{fontSize:22,fontWeight:800,color:"#dc2626"}}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:14,padding:18}}>
              <div style={{fontSize:11,color:"#444",textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>Job Breakdown (This Week)</div>
              {(()=>{
                const byType = currentWeekEntries.reduce((a,e)=>{ a[e.jobType]=(a[e.jobType]||0)+e.hours; return a; },{});
                const max = Math.max(...Object.values(byType),1);
                if(!Object.keys(byType).length) return <div style={{color:"#333",fontSize:13}}>No entries this week</div>;
                return Object.entries(byType).sort((a,b)=>b[1]-a[1]).map(([type,hrs])=>(
                  <div key={type} style={{marginBottom:10}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{fontSize:13,color:"#888"}}>{type}</span>
                      <span style={{fontSize:13,fontWeight:600,color:"#ccc"}}>{hrs.toFixed(1)}h</span>
                    </div>
                    <div style={{background:"#080808",borderRadius:4,height:5}}>
                      <div style={{height:"100%",borderRadius:4,background:JOB_COLORS[type]||"#dc2626",width:`${(hrs/max)*100}%`}}/>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        )}

        {/* ADMIN TAB */}
        {tab==="admin" && (
          <div style={{display:"flex",flexDirection:"column",gap:16}}>
            {!adminOpen ? (
              <div style={{textAlign:"center",padding:"60px 20px"}}>
                <div style={{fontSize:48,marginBottom:16}}>🔒</div>
                <div style={{fontSize:16,fontWeight:700,color:"#fff",marginBottom:8}}>Admin Area</div>
                <div style={{fontSize:13,color:"#444",marginBottom:24}}>Set hourly rates and manage settings</div>
                <button onClick={()=>requirePin("Admin Access",()=>setAdminOpen(true))} style={{padding:"14px 32px",background:"linear-gradient(135deg,#dc2626,#b91c1c)",border:"none",borderRadius:14,color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",boxShadow:"0 4px 24px rgba(220,38,38,0.35)"}}>
                  Unlock Admin
                </button>
              </div>
            ) : (
              <>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{fontSize:14,fontWeight:700,color:"#fff"}}>Admin Settings</div>
                  <button onClick={()=>setAdminOpen(false)} style={{background:"none",border:"1px solid #222",borderRadius:8,padding:"6px 14px",color:"#555",fontSize:12,cursor:"pointer"}}>🔒 Lock</button>
                </div>
                <div style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:14,padding:18}}>
                  <div style={{fontSize:11,color:"#444",textTransform:"uppercase",letterSpacing:"1px",marginBottom:16}}>💵 Hourly Rates</div>
                  {EMPLOYEES.map(emp=>(
                    <div key={emp} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #111"}}>
                      <div style={{fontSize:13,color:"#ccc"}}>{emp}</div>
                      <div style={{display:"flex",alignItems:"center",gap:8}}>
                        <span style={{fontSize:13,color:"#444"}}>$</span>
                        <input type="number" min="0" step="0.5" value={rates[emp]||""} onChange={e=>{const v=parseFloat(e.target.value)||0;setRates(p=>({...p,[emp]:v}));saveRate(emp,v);}} placeholder="0.00" style={{width:80,background:"#080808",border:"1px solid #222",borderRadius:8,padding:"8px 10px",color:"#e8e8e8",fontSize:14,outline:"none",textAlign:"right"}}/>
                        <span style={{fontSize:13,color:"#444"}}>/hr</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{background:"#0d0d0d",border:"1px solid #1e1e1e",borderRadius:14,padding:18}}>
                  <div style={{fontSize:11,color:"#444",textTransform:"uppercase",letterSpacing:"1px",marginBottom:14}}>This Week's Pay</div>
                  {EMPLOYEES.map(emp=>{
                    const hrs=currentWeekEntries.filter(e=>e.emp===emp).reduce((s,e)=>s+e.hours,0);
                    const pay=hrs*(rates[emp]||0);
                    return (
                      <div key={emp} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #111"}}>
                        <span style={{fontSize:13,color:"#888"}}>{emp}</span>
                        <div style={{display:"flex",gap:14,alignItems:"center"}}>
                          <span style={{fontSize:13,color:"#dc2626",fontWeight:600}}>{hrs.toFixed(1)}h</span>
                          {rates[emp]>0 && <span style={{fontSize:13,color:"#4ade80",fontWeight:600}}>${pay.toFixed(2)}</span>}
                        </div>
                      </div>
                    );
                  })}
                  <div style={{display:"flex",justifyContent:"space-between",paddingTop:12}}>
                    <span style={{fontSize:13,color:"#555",fontWeight:600}}>Total</span>
                    <span style={{fontSize:16,color:"#fff",fontWeight:800}}>${currentWeekEntries.reduce((s,e)=>s+e.hours*(rates[e.emp]||0),0).toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={()=>requirePin("Clear All Data",()=>{fetch("/api/entries",{method:"DELETE"});setAllData({});showToast("All data cleared");})} style={{padding:14,background:"none",border:"1px solid #2a1515",borderRadius:12,color:"#7f1d1d",fontSize:13,cursor:"pointer"}}>
                  🗑 Clear All Data
                </button>
              </>
            )}
          </div>
        )}
        </>)}
      </div>

      {pinModal && <PinModal title={pinModal.title} onSuccess={pinModal.onSuccess} onCancel={()=>setPinModal(null)}/>}

      {toast && (
        <div style={{position:"fixed",bottom:24,left:"50%",transform:"translateX(-50%)",background:toast.type==="err"?"#7f1d1d":"#14532d",border:`1px solid ${toast.type==="err"?"#ef4444":"#4ade80"}`,borderRadius:12,padding:"11px 20px",color:"#fff",fontSize:13,fontWeight:500,zIndex:1000,whiteSpace:"nowrap",boxShadow:"0 8px 32px rgba(0,0,0,0.6)",animation:"pp-fade 0.2s ease"}}>
          {toast.msg}
        </div>
      )}
      <style>{`@keyframes pp-fade{from{opacity:0;transform:translateX(-50%) translateY(8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}} select option{background:#111} *{box-sizing:border-box} input::placeholder,textarea::placeholder{color:#2a2a2a} input[type=number]::-webkit-inner-spin-button{opacity:0.3}`}</style>
    </div>
  );
}
