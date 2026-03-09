import { useState, useEffect, useRef, useCallback } from "react";

const EMOTES = [
  "wave","point","dance","dance2","dance3","laugh","cheer","renegade","griddy",
  "floss","orange_justice","fresh","default_dance","woah","nae_nae","dab","shoot",
  "savage","toosie_slide","buss_it","lottery","jerk","jersey","beatbox",
  "electro_shuffle","running_man","robot","moonwalk","breakdance","headbang",
  "milly_rock","backpack","uwu","sussy","smeeze","hit_the_quan","gangnam","twerk",
  "raise_the_roof","cabbage_patch","air_guitar","clap","sigma","rizz","skibidi",
  "npc","slay","yap","ohio","pookie","delulu","no_cap","bussin","vibe","mewing",
  "hawk_tuah","alpha","gyatt","sit","sleep","lean","sway","spin","flip",
  "slide","pose","strut","catwalk","swagger","bounce","groove","flex","stretch",
  "yawn","bow","curtsy","confused","facepalm","peace","thumbsup","celebrate",
  "bored","embarrassed","terrified","annoyed","happy","sad","angry","guitar","shrug","tada","salute","tilt"
];

const EMOTE_IDS = {
  wave:"128777973",point:"128853357",dance:"182435998",dance2:"182436117",dance3:"182436167",
  laugh:"129423131",cheer:"129423030",renegade:"6604804636",griddy:"10921008947",
  floss:"4256765598",orange_justice:"4755504972",fresh:"4755504972",default_dance:"4755504972",
  woah:"5915045828",nae_nae:"5896663526",dab:"5895239051",shoot:"6384167220",
  savage:"6384167220",toosie_slide:"6384167220",buss_it:"10921008947",lottery:"6384167220",
  jerk:"5896663526",jersey:"6384167220",beatbox:"6604804636",electro_shuffle:"6899567263",
  running_man:"6899567263",robot:"616158929",moonwalk:"4270959798",breakdance:"6899567263",
  headbang:"6899567263",milly_rock:"6899567263",backpack:"7714483163",uwu:"6896703778",
  sussy:"7715479740",smeeze:"4892765494",hit_the_quan:"5896663526",gangnam:"616158929",
  twerk:"6896703778",raise_the_roof:"6604804636",cabbage_patch:"6604804636",
  air_guitar:"6604804636",clap:"6604804636",sigma:"14007789789",rizz:"14007789789",
  skibidi:"13100017125",npc:"13100017125",slay:"13896700884",yap:"13100017125",
  ohio:"13100017125",pookie:"13896700884",delulu:"13896700884",no_cap:"14007789789",
  bussin:"14007789789",vibe:"13896700884",mewing:"13100017125",hawk_tuah:"14007789789",
  alpha:"14007789789",gyatt:"13896700884",sit:"2506281703",sleep:"2506281703",
  lean:"6896703778",sway:"6604804636",spin:"4755504972",flip:"6899567263",
  slide:"4270959798",pose:"6604804636",strut:"4270959798",catwalk:"4270959798",
  swagger:"4755504972",bounce:"6604804636",groove:"6604804636",flex:"6604804636",
  stretch:"6896703778",yawn:"6896703778",bow:"6896703778",curtsy:"6896703778",
  confused:"6896703778",facepalm:"6896703778",peace:"6896703778",thumbsup:"6604804636",
  celebrate:"6604804636",bored:"6896703778",embarrassed:"6896703778",terrified:"7715479740",
  annoyed:"7715479740",happy:"6604804636",sad:"6896703778",angry:"7715479740",
  guitar:"6604804636",shrug:"3360692915",tada:"3360686498",salute:"3360689549",tilt:"3360689775"
};

const SPEED_PRESETS = [
  { label:"Walk",   value:16,  color:"#4ade80", icon:"🚶" },
  { label:"Jog",    value:24,  color:"#a3e635", icon:"🏃" },
  { label:"Run",    value:40,  color:"#facc15", icon:"💨" },
  { label:"Sprint", value:65,  color:"#fb923c", icon:"🔥" },
  { label:"Sonic",  value:120, color:"#f87171", icon:"⚡" },
];

const SLOWMO_PRESETS = [
  { label:"0.1×", value:0.1,  icon:"🐌" },
  { label:"0.25×",value:0.25, icon:"🐢" },
  { label:"0.5×", value:0.5,  icon:"🦥" },
  { label:"0.75×",value:0.75, icon:"🚶" },
  { label:"1×",   value:1.0,  icon:"▶️"  },
];

const HEIGHT_PRESETS = [
  { label:"Tiny",    value:0.5,  icon:"🐭", color:"#a78bfa" },
  { label:"Small",   value:0.75, icon:"🧒", color:"#818cf8" },
  { label:"Normal",  value:1.0,  icon:"🧍", color:"#4ade80" },
  { label:"Tall",    value:1.35, icon:"🏀", color:"#facc15" },
  { label:"Giant",   value:2.0,  icon:"🦕", color:"#f87171" },
];

const SHIELD_EMOJIS = ["🛡️","👑","⭐","🔥","💎","⚡","🌟","🎯","👿","🦁","🐉","💀","🏆","🎭","🌈","🎪"];

const SWAG_ITEMS = [
  // ── BELTS ──
  { id:"belt_gold",    cat:"belt",   name:"Gold Chain Belt",  emoji:"🟡", color:"#fbbf24",
    effect:"sparkle", effectColor:"#fbbf24", rarity:"rare",
    desc:"Drips with gold. Visible on your waist to all players.",
    luaId:"rbxassetid://576459516" },
  { id:"belt_diamond", cat:"belt",   name:"Diamond Belt",     emoji:"💎", color:"#67e8f9",
    effect:"shimmer", effectColor:"#67e8f9", rarity:"legendary",
    desc:"Icy diamond encrusted belt. Shimmers with cyan particles.",
    luaId:"rbxassetid://48474803" },
  { id:"belt_skull",   cat:"belt",   name:"Skull Belt",       emoji:"💀", color:"#a78bfa",
    effect:"smoke",   effectColor:"#6d28d9", rarity:"rare",
    desc:"Dark skull buckle with purple smoke trail.",
    luaId:"rbxassetid://1236758" },
  // ── GLOVES ──
  { id:"gloves_gold",  cat:"gloves", name:"Gold Boxing Gloves",emoji:"🥊", color:"#fbbf24",
    effect:"sparks",  effectColor:"#fbbf24", rarity:"legendary",
    desc:"Heavy gold boxing gloves. Spark when you move.",
    luaId:"rbxassetid://11308620935" },
  { id:"gloves_fire",  cat:"gloves", name:"Fire Fists",        emoji:"🔥", color:"#f97316",
    effect:"fire",    effectColor:"#f97316", rarity:"epic",
    desc:"Flaming fists visible to all. Fire particles on both hands.",
    luaId:"rbxassetid://3234828" },
  { id:"gloves_ice",   cat:"gloves", name:"Ice Knuckles",      emoji:"🧊", color:"#67e8f9",
    effect:"frost",   effectColor:"#67e8f9", rarity:"epic",
    desc:"Frozen fist wraps with frost particle effect.",
    luaId:"rbxassetid://1672786091" },
  { id:"gloves_black", cat:"gloves", name:"Black Leather",     emoji:"🖤", color:"#374151",
    effect:"none",    effectColor:"#374151", rarity:"common",
    desc:"Sleek black leather gloves. Clean and minimal.",
    luaId:"rbxassetid://11308620935" },
  // ── AURA / EFFECTS ──
  { id:"aura_gold",    cat:"aura",   name:"Gold Aura",         emoji:"✨", color:"#fbbf24",
    effect:"aura",    effectColor:"#fbbf24", rarity:"legendary",
    desc:"Golden particle aura surrounds your entire character.",
    luaId:"rbxassetid://2497948461" },
  { id:"aura_purple",  cat:"aura",   name:"Purple Aura",       emoji:"🌌", color:"#a78bfa",
    effect:"aura",    effectColor:"#a78bfa", rarity:"epic",
    desc:"Dark purple energy aura. Floats around you visibly.",
    luaId:"rbxassetid://2497948461" },
  { id:"aura_flame",   cat:"aura",   name:"Flame Aura",        emoji:"🔥", color:"#f97316",
    effect:"fire",    effectColor:"#f97316", rarity:"epic",
    desc:"Ring of fire that orbits your body constantly.",
    luaId:"rbxassetid://3234828" },
  { id:"aura_electric",cat:"aura",   name:"Lightning Aura",    emoji:"⚡", color:"#facc15",
    effect:"sparks",  effectColor:"#facc15", rarity:"legendary",
    desc:"Electric sparks crackle around your whole body.",
    luaId:"rbxassetid://2636350779" },
  { id:"aura_ice",     cat:"aura",   name:"Blizzard Aura",     emoji:"❄️", color:"#bae6fd",
    effect:"frost",   effectColor:"#bae6fd", rarity:"rare",
    desc:"Swirling blizzard effect with snowflakes orbiting you.",
    luaId:"rbxassetid://1672786091" },
  // ── ACCESSORIES ──
  { id:"acc_chain",    cat:"acc",    name:"Platinum Chain",    emoji:"📿", color:"#e2e8f0",
    effect:"shimmer", effectColor:"#e2e8f0", rarity:"rare",
    desc:"Heavy platinum chain around your neck. Gleams under light.",
    luaId:"rbxassetid://576459516" },
  { id:"acc_crown",    cat:"acc",    name:"Gold Crown",        emoji:"👑", color:"#fbbf24",
    effect:"sparkle", effectColor:"#fbbf24", rarity:"legendary",
    desc:"Jeweled gold crown visible to everyone. Sparkle effect.",
    luaId:"rbxassetid://1285307" },
  { id:"acc_wings",    cat:"acc",    name:"Dark Wings",        emoji:"🦇", color:"#7c3aed",
    effect:"smoke",   effectColor:"#7c3aed", rarity:"legendary",
    desc:"Massive dark wings on your back with purple smoke.",
    luaId:"rbxassetid://32067512" },
  { id:"acc_katana",   cat:"acc",    name:"Katana (Back)",     emoji:"⚔️", color:"#94a3b8",
    effect:"shimmer", effectColor:"#94a3b8", rarity:"epic",
    desc:"Cosmetic katana strapped to your back. Visible display only.",
    luaId:"rbxassetid://11245003" },
];

const SWAG_CATS = [
  { id:"all",    label:"All",        icon:"🌟" },
  { id:"belt",   label:"Belts",      icon:"🟡" },
  { id:"gloves", label:"Gloves",     icon:"🥊" },
  { id:"aura",   label:"Auras",      icon:"✨" },
  { id:"acc",    label:"Accessories",icon:"📿" },
];

const RARITY_COLORS = {
  common:    { color:"#94a3b8", label:"COMMON"    },
  rare:      { color:"#60a5fa", label:"RARE"      },
  epic:      { color:"#a78bfa", label:"EPIC"      },
  legendary: { color:"#fbbf24", label:"LEGENDARY" },
};

const EFFECT_LUA = {
  sparkle: `-- Gold sparkle particle effect
local ps = Instance.new("ParticleEmitter")
ps.Texture = "rbxassetid://241922778"
ps.Rate = 20; ps.Lifetime = NumberRange.new(0.5,1.2)
ps.Color = ColorSequence.new(Color3.fromRGB(255,215,0))
ps.Size = NumberSequence.new(0.2); ps.Parent = char.HumanoidRootPart`,
  shimmer: `-- Shimmer/shine particle effect
local ps = Instance.new("ParticleEmitter")
ps.Texture = "rbxassetid://1266170463"
ps.Rate = 15; ps.Lifetime = NumberRange.new(0.3,0.8)
ps.Color = ColorSequence.new(Color3.fromRGB(200,240,255))
ps.Size = NumberSequence.new(0.15); ps.Parent = char.HumanoidRootPart`,
  fire: `-- Fire particle effect
local fire = Instance.new("Fire")
fire.Heat = 5; fire.Size = 2
fire.Color = Color3.fromRGB(255,120,0)
fire.SecondaryColor = Color3.fromRGB(255,50,0)
fire.Parent = char.HumanoidRootPart`,
  frost: `-- Frost/ice particle effect  
local ps = Instance.new("ParticleEmitter")
ps.Texture = "rbxassetid://1266170463"
ps.Rate = 12; ps.Color = ColorSequence.new(Color3.fromRGB(150,230,255))
ps.Lifetime = NumberRange.new(0.5,1.0)
ps.RotSpeed = NumberRange.new(-45,45); ps.Parent = char.HumanoidRootPart`,
  smoke: `-- Smoke particle effect
local smoke = Instance.new("Smoke")
smoke.Opacity = 0.3; smoke.RiseVelocity = 1
smoke.Color = Color3.fromRGB(80,0,120)
smoke.Parent = char.HumanoidRootPart`,
  sparks: `-- Electric spark effect
local sparks = Instance.new("Sparkles")
sparks.SparkleColor = Color3.fromRGB(255,220,0)
sparks.Parent = char.HumanoidRootPart`,
  aura: `-- Full body aura (BodyColors + ParticleEmitter)
local ps = Instance.new("ParticleEmitter")
ps.Texture = "rbxassetid://241922778"
ps.Rate = 30; ps.Speed = NumberRange.new(2,4)
ps.Lifetime = NumberRange.new(1,2); ps.RotSpeed = NumberRange.new(-180,180)
ps.Parent = char.HumanoidRootPart`,
};



const OUTFITS = [
  { id:1,  name:"Classic Noob",  color:"#4ade80", emoji:"🟢", tags:["default","classic"] },
  { id:2,  name:"Emo Drip",      color:"#a78bfa", emoji:"🖤", tags:["dark","drip"] },
  { id:3,  name:"Ninja Fit",     color:"#6366f1", emoji:"🥷", tags:["dark","stealth"] },
  { id:4,  name:"Roblox OG",     color:"#ef4444", emoji:"🔴", tags:["classic","og"] },
  { id:5,  name:"Ice Cold",      color:"#67e8f9", emoji:"🧊", tags:["cool","winter"] },
  { id:6,  name:"Gold God",      color:"#fbbf24", emoji:"👑", tags:["flex","rich"] },
  { id:7,  name:"Galaxy Brain",  color:"#818cf8", emoji:"🌌", tags:["space","rare"] },
  { id:8,  name:"Fire Lord",     color:"#f97316", emoji:"🔥", tags:["fire","drip"] },
  { id:9,  name:"Pink Royale",   color:"#f472b6", emoji:"🌸", tags:["pink","royal"] },
  { id:10, name:"Carbon Fiber",  color:"#64748b", emoji:"⚫", tags:["dark","sleek"] },
  { id:11, name:"Toxic Green",   color:"#84cc16", emoji:"☢️", tags:["neon","toxic"] },
  { id:12, name:"Ocean Wave",    color:"#0ea5e9", emoji:"🌊", tags:["blue","chill"] },
  { id:13, name:"Synthwave",     color:"#c026d3", emoji:"🎵", tags:["neon","retro"] },
  { id:14, name:"Blood Moon",    color:"#dc2626", emoji:"🩸", tags:["dark","rare"] },
  { id:15, name:"Arctic Fox",    color:"#e2e8f0", emoji:"🦊", tags:["white","clean"] },
  { id:16, name:"Void Walker",   color:"#4f46e5", emoji:"🌑", tags:["dark","rare"] },
];

// Simulated nearby players for emote-copy / outfit-copy demo
const NEARBY_PLAYERS = [
  { name:"xX_Shadow_Xx",  emote:"renegade",  outfit:"Emo Drip",    outfitColor:"#a78bfa", outfitEmoji:"🖤", dist:"3 studs" },
  { name:"ProGamer2009",  emote:"griddy",    outfit:"Fire Lord",   outfitColor:"#f97316", outfitEmoji:"🔥", dist:"7 studs" },
  { name:"RobloxQueen",   emote:"floss",     outfit:"Pink Royale", outfitColor:"#f472b6", outfitEmoji:"🌸", dist:"11 studs" },
  { name:"NightCrawler",  emote:"sigma",     outfit:"Ninja Fit",   outfitColor:"#6366f1", outfitEmoji:"🥷", dist:"15 studs" },
  { name:"IceDragon99",   emote:"moonwalk",  outfit:"Ice Cold",    outfitColor:"#67e8f9", outfitEmoji:"🧊", dist:"20 studs" },
];

const TABS = [
  { id:"emotes",  icon:"💃", label:"EMOTES"  },
  { id:"sync",    icon:"🔗", label:"SYNC"    },
  { id:"speed",   icon:"⚡", label:"SPEED"   },
  { id:"slowmo",  icon:"🐢", label:"SLOW-MO" },
  { id:"height",  icon:"📏", label:"HEIGHT"  },
  { id:"outfit",  icon:"👗", label:"OUTFITS" },
  { id:"shield",  icon:"🛡️", label:"SHIELD"  },
  { id:"swag",    icon:"🥊", label:"SWAG"    },
  { id:"console", icon:"🖥️", label:"CONSOLE" },
];

const TOAST_TYPES = {
  success:{ color:"#4ade80", bg:"rgba(74,222,128,0.1)",   border:"rgba(74,222,128,0.3)",   icon:"✅" },
  error:  { color:"#f87171", bg:"rgba(248,113,113,0.1)",  border:"rgba(248,113,113,0.3)",  icon:"❌" },
  info:   { color:"#67e8f9", bg:"rgba(103,232,249,0.1)",  border:"rgba(103,232,249,0.3)",  icon:"ℹ️"  },
  warn:   { color:"#facc15", bg:"rgba(250,204,21,0.1)",   border:"rgba(250,204,21,0.3)",   icon:"⚠️" },
  emote:  { color:"#c4b5fd", bg:"rgba(196,181,253,0.1)",  border:"rgba(196,181,253,0.3)",  icon:"💃" },
  outfit: { color:"#f472b6", bg:"rgba(244,114,182,0.1)",  border:"rgba(244,114,182,0.3)",  icon:"👗" },
  speed:  { color:"#fb923c", bg:"rgba(251,146,60,0.1)",   border:"rgba(251,146,60,0.3)",   icon:"⚡" },
  sync:   { color:"#4ade80", bg:"rgba(74,222,128,0.08)",  border:"rgba(74,222,128,0.25)",  icon:"🔗" },
  shield: { color:"#fbbf24", bg:"rgba(251,191,36,0.1)",   border:"rgba(251,191,36,0.3)",   icon:"🛡️" },
  slowmo: { color:"#67e8f9", bg:"rgba(103,232,249,0.08)", border:"rgba(103,232,249,0.25)", icon:"🐢" },
  swag:   { color:"#fbbf24", bg:"rgba(251,191,36,0.1)",  border:"rgba(251,191,36,0.3)",  icon:"🥊" },
  height: { color:"#a78bfa", bg:"rgba(167,139,250,0.1)",  border:"rgba(167,139,250,0.3)",  icon:"📏" },
  copy:   { color:"#38bdf8", bg:"rgba(56,189,248,0.1)",   border:"rgba(56,189,248,0.3)",   icon:"📋" },
};

const genCode = () => Math.random().toString(36).slice(2,6).toUpperCase();
const ts = () => new Date().toLocaleTimeString("en",{hour12:false,hour:"2-digit",minute:"2-digit",second:"2-digit"});

export default function KeystoneV6() {
  const [tab, setTab]                   = useState("emotes");
  const [search, setSearch]             = useState("");
  const [loop, setLoop]                 = useState(false);
  const [currentEmote, setCurrent]      = useState(null);
  const [speed, setSpeed]               = useState(16);
  const [customSpeed, setCustomSpd]     = useState("");
  const [speedLocked, setSpeedLock]     = useState(false);
  const [slowmo, setSlowmo]             = useState(1.0);
  const [slowmoOn, setSlowmoOn]         = useState(false);
  const [height, setHeight]             = useState(1.0);
  const [customHeight, setCustomH]      = useState("");
  const [heightLocked, setHeightLock]   = useState(false);
  const [shieldEmoji, setShieldEmoji]   = useState("🛡️");
  const [shieldLabel, setShieldLabel]   = useState("ADMIN");
  const [shieldActive, setShieldActive] = useState(true);
  const [playerTarget, setPlayerTarget] = useState("");
  const [syncCode, setSyncCode]         = useState(genCode);
  const [joinCode, setJoinCode]         = useState("");
  const [syncPlayers, setSyncPlayers]   = useState(["You (host)"]);
  const [syncActive, setSyncActive]     = useState(false);
  const [syncEmote, setSyncEmote]       = useState(null);
  const [outfitSearch, setOutfitSearch] = useState("");
  const [outfitTag, setOutfitTag]       = useState("all");
  const [selectedOutfit, setSelectedOut]= useState(null);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const [customOutfit, setCustomOutfit] = useState({ name:"", ids:"" });
  const [swagCat, setSwagCat]           = useState("all");
  const [equippedSwag, setEquippedSwag] = useState([]);
  const [swagSearch, setSwagSearch]     = useState("");
  const [minimized, setMin]             = useState(false);
  const [showCredits, setShowCredits]   = useState(false);
  const [toasts, setToasts]             = useState([]);
  const [logs, setLogs]                 = useState([
    { t:ts(), type:"success", msg:"Keystone v6 loaded — by hustlexo ✅" },
    { t:ts(), type:"info",    msg:`${EMOTES.length} emotes ready` },
    { t:ts(), type:"success", msg:"All systems online 🟢" },
  ]);

  const logsEndRef = useRef(null);
  const toastIdRef = useRef(0);
  const tabBarRef  = useRef(null);

  useEffect(() => { logsEndRef.current?.scrollIntoView({ behavior:"smooth" }); }, [logs]);

  // Auto-scroll active tab into view
  useEffect(() => {
    if (!tabBarRef.current) return;
    const activeBtn = tabBarRef.current.querySelector('[data-active="true"]');
    if (activeBtn) activeBtn.scrollIntoView({ behavior:"smooth", block:"nearest", inline:"center" });
  }, [tab]);

  /* ── toast ── */
  const toast = useCallback((type, title, sub="") => {
    const id = ++toastIdRef.current;
    setToasts(p => [...p, { id, type, title, sub, dying:false }]);
    setLogs(p => [...p.slice(-99), { t:ts(), type, msg: sub ? `${title} — ${sub}` : title }]);
    setTimeout(() => {
      setToasts(p => p.map(t => t.id===id ? {...t,dying:true} : t));
      setTimeout(() => setToasts(p => p.filter(t => t.id!==id)), 380);
    }, 3200);
  }, []);

  /* ── actions ── */
  const playEmote = (name) => {
    setCurrent(name);
    toast("emote", `▶ ${name}`, loop?"Looping 🔁":slowmoOn?`${slowmo}× slow-mo`:`ID: ${EMOTE_IDS[name]||"custom"}`);
  };
  const stopEmote = () => { setCurrent(null); toast("info","⏹ Emote stopped"); };
  const toggleLoop = () => { const n=!loop; setLoop(n); toast("info",n?"Loop ON 🔁":"Loop OFF","Affects current emote"); };
  const applySpeed = (v) => {
    setSpeed(v);
    const p = SPEED_PRESETS.find(x=>x.value===v);
    toast("speed",`Speed → ${v}`, p?`${p.icon} ${p.label} mode`:"Custom speed applied");
  };
  const applySlowmo = (v) => {
    setSlowmo(v); setSlowmoOn(v!==1.0);
    const p = SLOWMO_PRESETS.find(x=>x.value===v);
    toast("slowmo", v===1.0?"Normal speed restored":`Slow-mo ${v}×`, p?`${p.icon} animation speed changed`:"");
  };
  const applyHeight = (v) => {
    setHeight(v);
    const p = HEIGHT_PRESETS.find(x=>x.value===v);
    toast("height",`Height → ${v}×`, p?`${p.icon} ${p.label}`:"Custom height applied");
  };
  const toggleHeightLock = () => {
    const n=!heightLocked; setHeightLock(n);
    toast(n?"success":"warn", n?`🔒 Height locked at ${height}×`:"🔓 Height unlocked", n?"Persists after respawn":"Free to change");
  };
  const resetHeight = () => { applyHeight(1.0); setHeightLock(false); toast("info","Height reset to normal"); };
  const syncBroadcast = (name) => {
    setSyncEmote(name);
    toast("sync",`🔗 Synced "${name}"`,`Sent to ${syncPlayers.length} player(s)`);
  };
  const copyEmoteFromPlayer = (player) => {
    setCurrent(player.emote); setTab("emotes");
    toast("copy",`Copied emote from ${player.name}`,`▶ ${player.emote}`);
  };
  const copyOutfitFromPlayer = (player) => {
    const o = { id:Date.now(), name:`${player.name}'s Outfit`, color:player.outfitColor, emoji:player.outfitEmoji, tags:["copied"] };
    setSavedOutfits(p=>[...p,o]); setSelectedOut(o);
    toast("copy",`Outfit copied from ${player.name}`,player.outfit);
  };
  const wearOutfit = (o) => { setSelectedOut(o); toast("outfit",`👗 Wearing: ${o.name}`,o.tags.join(", ")); };
  const saveOutfit = (o) => {
    if(savedOutfits.find(s=>s.id===o.id)){ toast("warn","Already saved","Outfit already in your list"); return; }
    setSavedOutfits(p=>[...p,o]); toast("success",`💾 Saved: ${o.name}`);
  };
  const addCustomOutfit = () => {
    if(!customOutfit.name){ toast("error","No name","Enter an outfit name first"); return; }
    const o = { id:Date.now(), name:customOutfit.name, color:"#7c3aed", emoji:"✨", tags:["custom"] };
    setSavedOutfits(p=>[...p,o]); toast("outfit",`✨ Custom outfit added`,customOutfit.name);
    setCustomOutfit({ name:"", ids:"" });
  };
  const joinSync = () => {
    if(!joinCode){ toast("error","No code","Enter a sync code"); return; }
    if(joinCode.length!==4){ toast("warn","Invalid code","Code must be 4 characters"); return; }
    setSyncPlayers(p=>[...p,`Guest_${joinCode}`]);
    toast("sync",`Player joined: ${joinCode}`,"Session updated");
    setJoinCode("");
  };
  const toggleSync = () => {
    const n=!syncActive; setSyncActive(n);
    toast("sync",n?"🔗 Sync session started":"Sync session ended",n?`Code: ${syncCode}`:"");
  };
  const kickPlayer = (name,i) => {
    setSyncPlayers(p=>p.filter((_,j)=>j!==i));
    toast("warn",`${name} kicked`,"Session updated");
  };
  const giveShield = () => {
    if(!playerTarget){ toast("error","No player","Enter a player name"); return; }
    toast("shield",`🛡️ Shield given`,playerTarget); setPlayerTarget("");
  };
  const removeShield = () => {
    if(!playerTarget){ toast("error","No player","Enter a player name"); return; }
    toast("warn","Shield removed",playerTarget); setPlayerTarget("");
  };
  const applyShield = () => toast("shield","Shield updated",`${shieldEmoji} "${shieldLabel}"`);
  const toggleShieldVisible = () => {
    const n=!shieldActive; setShieldActive(n);
    toast(n?"shield":"warn",n?"🛡️ Shield shown":"Shield hidden",n?"Visible to all players":"No longer visible");
  };
  /* ── swag ── */
  const equipSwag = (item) => {
    const alreadyOn = equippedSwag.find(x=>x.id===item.id);
    if (alreadyOn) {
      setEquippedSwag(p=>p.filter(x=>x.id!==item.id));
      toast("info", `Removed: ${item.name}`, item.emoji + " unequipped");
    } else {
      // for belts/gloves — only one of each cat at a time
      if (item.cat === "belt" || item.cat === "gloves") {
        setEquippedSwag(p=>[...p.filter(x=>x.cat!==item.cat), item]);
      } else {
        setEquippedSwag(p=>[...p, item]);
      }
      const r = RARITY_COLORS[item.rarity];
      toast("swag", `${item.emoji} ${item.name}`, `${r.label} · ${item.effect} effect active`);
    }
  };
  const removeAllSwag = () => {
    setEquippedSwag([]);
    toast("warn","All accessories removed","Cleared");
  };

  const switchTab = (id) => {
    setTab(id);
    const t=TABS.find(x=>x.id===id);
    toast("info",`${t.icon} ${t.label}`,"Tab switched");
  };
  const newSyncCode = () => { const c=genCode(); setSyncCode(c); toast("info","New code generated",`Code: ${c}`); };
  const resetSpeed = () => { applySpeed(16); setSpeedLock(false); };
  const setPlayerSpeed = () => {
    if(!playerTarget){ toast("error","No player","Enter a player name"); return; }
    toast("speed",`${playerTarget} → speed ${speed}`,"Applied remotely"); setPlayerTarget("");
  };

  /* ── filtered ── */
  const filteredEmotes = EMOTES.filter(e=>e.includes(search.toLowerCase().replace(/ /g,"_")));
  const allTags = ["all",...Array.from(new Set(OUTFITS.flatMap(o=>o.tags)))];
  const filteredOutfits = OUTFITS.filter(o=>
    (outfitTag==="all"||o.tags.includes(outfitTag))&&
    o.name.toLowerCase().includes(outfitSearch.toLowerCase())
  );

  /* ── lua ── */
  const luaFor = () => {
    if(tab==="emotes"&&currentEmote) return `EmoteLoader:PlayEmote("${currentEmote}"${loop?", true":""})`;
    if(tab==="speed") return speedLocked?`EmoteLoader:LockSpeed(${speed})`:`EmoteLoader:SetSpeed(${speed})`;
    if(tab==="slowmo") return `EmoteLoader:SetAnimSpeed(${slowmo})`;
    if(tab==="height") return heightLocked?`EmoteLoader:LockHeight(${height})`:`EmoteLoader:SetHeight(${height})`;
    if(tab==="sync"&&syncEmote) return `EmoteLoader:SyncEmote("${syncEmote}", "${syncCode}"${loop?", true":""})`;
    if(tab==="outfit"&&selectedOutfit) return `EmoteLoader:WearOutfit("${selectedOutfit.name}")`;
    if(tab==="swag"&&equippedSwag.length>0) return equippedSwag.map(x=>`EmoteLoader:EquipAccessory("${x.luaId}") -- ${x.name}`).join("\n");
    if(tab==="shield") return `EmoteLoader:SetShieldEmoji("${shieldEmoji}")\nEmoteLoader:SetShieldLabel("${shieldLabel}")`;
    return "-- perform an action to generate Lua";
  };

  /* ── css ── */
  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=JetBrains+Mono:wght@400;700&family=Rajdhani:wght@500;600;700&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    ::-webkit-scrollbar{width:3px;height:3px}
    ::-webkit-scrollbar-track{background:rgba(255,255,255,0.02)}
    ::-webkit-scrollbar-thumb{background:rgba(124,58,237,0.45);border-radius:4px}
    @keyframes ks-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
    @keyframes ks-toast{from{opacity:0;transform:translateX(115%)}to{opacity:1;transform:none}}
    @keyframes ks-out{from{opacity:1;transform:none}to{opacity:0;transform:translateX(115%)}}
    @keyframes ks-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.45;transform:scale(0.88)}}
    @keyframes ks-glow{0%,100%{box-shadow:0 0 10px #7c3aed44}50%{box-shadow:0 0 24px #7c3aed99,0 0 48px #7c3aed22}}
    @keyframes ks-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
    @keyframes ks-bar{from{width:100%}to{width:0%}}
    @keyframes ks-spin{to{transform:rotate(360deg)}}
    @keyframes ks-credits{from{opacity:0;transform:scale(0.92)}to{opacity:1;transform:scale(1)}}
    .ks-btn:hover{filter:brightness(1.18)!important;transform:translateY(-1px)!important}
    .ks-btn:active{transform:translateY(0px)!important}
    .ks-emote:hover{background:rgba(124,58,237,0.14)!important;border-color:rgba(124,58,237,0.35)!important;color:#e2d9ff!important}
    .ks-tab:hover{background:rgba(124,58,237,0.09)!important;color:rgba(255,255,255,0.65)!important}
    .ks-outfit:hover{transform:translateY(-2px)!important;box-shadow:0 6px 20px rgba(0,0,0,0.4)!important}
    .ks-player:hover{background:rgba(56,189,248,0.06)!important;border-color:rgba(56,189,248,0.2)!important}
    input:focus{border-color:rgba(124,58,237,0.5)!important;box-shadow:0 0 0 2px rgba(124,58,237,0.12)!important}
  `;

  const F = { panel:"'Rajdhani','Segoe UI',sans-serif", mono:"'JetBrains Mono',monospace", head:"'Orbitron',sans-serif" };

  const inp = {
    width:"100%", padding:"8px 11px", borderRadius:8,
    border:"1px solid rgba(255,255,255,0.09)", background:"rgba(255,255,255,0.04)",
    color:"#fff", fontSize:13, outline:"none", fontFamily:F.panel, transition:"border-color 0.15s, box-shadow 0.15s",
  };

  const btn = (c="#7c3aed", ghost=false, sm=false) => ({
    padding: sm?"5px 10px":"8px 14px", borderRadius:8,
    border: ghost?`1px solid ${c}44`:"none",
    background: ghost?`${c}14`:`linear-gradient(135deg,${c}ee,${c}88)`,
    color: ghost?c:"#fff", cursor:"pointer",
    fontSize: sm?10:11, fontWeight:700, letterSpacing:"0.05em",
    transition:"all 0.14s", fontFamily:F.panel, flexShrink:0,
  });

  const Card = ({children, style={}}) => (
    <div style={{ background:"rgba(255,255,255,0.022)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:10, padding:"11px 13px", ...style }}>
      {children}
    </div>
  );
  const Lbl = ({children}) => (
    <div style={{ color:"rgba(255,255,255,0.28)", fontSize:9, letterSpacing:"0.18em", fontWeight:700, marginBottom:7, fontFamily:F.panel }}>{children}</div>
  );
  const HR = () => <div style={{ height:1, background:"rgba(255,255,255,0.055)", margin:"12px 0" }} />;

  const BigNum = ({val, unit="", color1="#a78bfa", color2="#f472b6"}) => (
    <div style={{
      fontSize:58, fontWeight:900, lineHeight:1, letterSpacing:"-0.02em",
      background:`linear-gradient(135deg,${color1},${color2})`,
      WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
      fontFamily:F.head,
    }}>{val}{unit}</div>
  );

  return (
    <div style={{
      minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center",
      background:"#04040d",
      backgroundImage:"radial-gradient(ellipse 65% 50% at 18% 22%,#120320 0%,transparent 55%), radial-gradient(ellipse 50% 60% at 82% 78%,#08132a 0%,transparent 55%)",
      position:"relative", overflow:"hidden", fontFamily:F.panel,
    }}>
      <style>{css}</style>

      {/* bg grid */}
      <div style={{ position:"absolute", inset:0, opacity:0.022,
        backgroundImage:"linear-gradient(#7c3aed 1px,transparent 1px),linear-gradient(90deg,#7c3aed 1px,transparent 1px)",
        backgroundSize:"30px 30px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:"8%", left:"4%", width:340, height:340, borderRadius:"50%",
        background:"radial-gradient(circle,rgba(124,58,237,0.07) 0%,transparent 70%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:"6%", right:"4%", width:300, height:300, borderRadius:"50%",
        background:"radial-gradient(circle,rgba(219,39,119,0.05) 0%,transparent 70%)", pointerEvents:"none" }} />

      {/* ── TOASTS ── */}
      <div style={{ position:"fixed", top:14, right:14, zIndex:9999, display:"flex", flexDirection:"column", gap:7, maxWidth:290, pointerEvents:"none" }}>
        {toasts.map(t => {
          const tt = TOAST_TYPES[t.type]||TOAST_TYPES.info;
          return (
            <div key={t.id} style={{
              background:"rgba(5,5,14,0.97)", border:`1px solid ${tt.border}`,
              borderLeft:`3px solid ${tt.color}`, borderRadius:10, padding:"9px 12px",
              boxShadow:`0 4px 28px rgba(0,0,0,0.55), 0 0 18px ${tt.color}14`,
              animation: t.dying?"ks-out 0.32s ease forwards":"ks-toast 0.28s cubic-bezier(0.34,1.56,0.64,1) forwards",
              fontFamily:F.panel, position:"relative", overflow:"hidden", pointerEvents:"auto",
            }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:14 }}>{tt.icon}</span>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ color:"#fff", fontWeight:700, fontSize:12, letterSpacing:"0.04em",
                    whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{t.title}</div>
                  {t.sub && <div style={{ color:"rgba(255,255,255,0.38)", fontSize:10, marginTop:1,
                    whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{t.sub}</div>}
                </div>
              </div>
              <div style={{ position:"absolute", bottom:0, left:0, height:2,
                background:`linear-gradient(90deg,${tt.color},${tt.color}33)`,
                animation:"ks-bar 3.2s linear forwards" }} />
            </div>
          );
        })}
      </div>

      {/* ── CREDITS MODAL ── */}
      {showCredits && (
        <div style={{
          position:"fixed", inset:0, zIndex:9998, display:"flex", alignItems:"center", justifyContent:"center",
          background:"rgba(0,0,0,0.75)", backdropFilter:"blur(8px)",
        }} onClick={() => setShowCredits(false)}>
          <div onClick={e=>e.stopPropagation()} style={{
            background:"rgba(7,7,18,0.99)", border:"1px solid rgba(124,58,237,0.35)",
            borderRadius:18, padding:"32px 36px", textAlign:"center", maxWidth:320,
            boxShadow:"0 0 80px rgba(124,58,237,0.25), 0 0 0 1px rgba(255,255,255,0.03) inset",
            animation:"ks-credits 0.3s cubic-bezier(0.34,1.56,0.64,1)",
          }}>
            <div style={{ fontSize:44, marginBottom:12, animation:"ks-float 2s infinite" }}>⚡</div>
            <div style={{ color:"#fff", fontFamily:F.head, fontSize:22, fontWeight:900, letterSpacing:"0.12em", marginBottom:4 }}>KEYSTONE</div>
            <div style={{ color:"rgba(167,139,250,0.7)", fontSize:10, letterSpacing:"0.25em", marginBottom:24 }}>ADMIN PANEL · v6.0</div>
            <div style={{ background:"rgba(124,58,237,0.1)", border:"1px solid rgba(124,58,237,0.25)", borderRadius:10, padding:"16px 20px", marginBottom:20 }}>
              <div style={{ color:"rgba(255,255,255,0.35)", fontSize:10, letterSpacing:"0.15em", marginBottom:8 }}>CREATED BY</div>
              <div style={{
                color:"#fff", fontFamily:F.head, fontSize:26, fontWeight:900, letterSpacing:"0.1em",
                background:"linear-gradient(135deg,#a78bfa,#f472b6,#facc15)",
                WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
              }}>hustlexo</div>
              <div style={{ color:"rgba(255,255,255,0.25)", fontSize:10, marginTop:6 }}>Keystone Game Owner</div>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:20 }}>
              {[
                ["💃", `${EMOTES.length}`, "Emotes"],
                ["📏", "8", "Tabs"],
                ["👗", `${OUTFITS.length}`, "Outfits"],
                ["🔗", "∞", "Sync"],
              ].map(([icon,val,lbl]) => (
                <div key={lbl} style={{ background:"rgba(255,255,255,0.03)", borderRadius:8, padding:"10px 0" }}>
                  <div style={{ fontSize:18 }}>{icon}</div>
                  <div style={{ color:"#a78bfa", fontWeight:900, fontSize:18, fontFamily:F.head }}>{val}</div>
                  <div style={{ color:"rgba(255,255,255,0.3)", fontSize:9, letterSpacing:"0.1em" }}>{lbl}</div>
                </div>
              ))}
            </div>
            <button className="ks-btn" onClick={() => setShowCredits(false)} style={{ ...btn(), width:"100%" }}>CLOSE</button>
          </div>
        </div>
      )}

      {/* ── PANEL ── */}
      <div style={{
        width:492, maxWidth:"98vw",
        background:"rgba(6,6,15,0.99)",
        border:"1px solid rgba(124,58,237,0.22)",
        borderRadius:18,
        boxShadow:"0 0 90px rgba(124,58,237,0.1), 0 0 0 1px rgba(255,255,255,0.025) inset, 0 40px 80px rgba(0,0,0,0.7)",
        overflow:"hidden",
      }}>

        {/* HEADER */}
        <div style={{
          background:"linear-gradient(90deg,rgba(124,58,237,0.2) 0%,rgba(219,39,119,0.1) 100%)",
          borderBottom:"1px solid rgba(124,58,237,0.18)",
          padding:"12px 16px", display:"flex", alignItems:"center", justifyContent:"space-between",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:11 }}>
            <div style={{
              width:36, height:36, borderRadius:10,
              background:"linear-gradient(135deg,#7c3aed,#db2777)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:18, animation:"ks-glow 2.5s ease-in-out infinite", cursor:"pointer",
            }} onClick={() => setShowCredits(true)}>⚡</div>
            <div>
              <div style={{ color:"#fff", fontWeight:900, fontSize:17, letterSpacing:"0.1em", lineHeight:1, fontFamily:F.head }}>KEYSTONE</div>
              <div style={{ color:"rgba(167,139,250,0.72)", fontSize:8, letterSpacing:"0.22em", fontWeight:600 }}>
                by <span style={{ color:"#f472b6" }}>hustlexo</span> · v6.0
              </div>
            </div>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:12 }}>
            {syncActive && (
              <div style={{ display:"flex", alignItems:"center", gap:5, color:"#4ade80", fontSize:9, fontWeight:700, letterSpacing:"0.1em" }}>
                <div style={{ width:6, height:6, borderRadius:"50%", background:"#4ade80", animation:"ks-pulse 1.2s infinite" }} />
                SYNC {syncPlayers.length}P
              </div>
            )}
            {slowmoOn && <div style={{ color:"#67e8f9", fontSize:9, fontWeight:700 }}>🐢 {slowmo}×</div>}
            {height!==1.0 && <div style={{ color:"#a78bfa", fontSize:9, fontWeight:700 }}>📏 {height}×</div>}
            <div style={{ display:"flex", gap:5 }}>
              <div title="Shield toggle" onClick={toggleShieldVisible} style={{
                width:12, height:12, borderRadius:"50%", background:shieldActive?"#4ade80":"#444",
                cursor:"pointer", boxShadow:shieldActive?"0 0 7px #4ade80":"none", transition:"all 0.2s",
              }} />
              <div title="Credits" onClick={() => setShowCredits(true)} style={{
                width:12, height:12, borderRadius:"50%", background:"#f472b6",
                cursor:"pointer", boxShadow:"0 0 5px #f472b666",
              }} />
              <div title="Minimize" onClick={() => { setMin(!minimized); toast("info",minimized?"Panel expanded":"Panel minimized"); }} style={{
                width:12, height:12, borderRadius:"50%", background:"#facc15",
                cursor:"pointer", boxShadow:"0 0 5px #facc1566",
              }} />
            </div>
          </div>
        </div>

        {!minimized && <>
          {/* TABS */}
          <div style={{
            display:"flex", overflowX:"auto", borderBottom:"1px solid rgba(255,255,255,0.05)",
            background:"rgba(0,0,0,0.3)", scrollbarWidth:"none", WebkitOverflowScrolling:"touch",
            msOverflowStyle:"none", scrollSnapType:"x proximity",
          }}
            ref={tabBarRef}
          >
            {TABS.map(t => (
              <button key={t.id} className="ks-tab" data-active={tab===t.id ? 'true' : 'false'} onClick={() => switchTab(t.id)} style={{
                flex:"0 0 auto", padding:"9px 13px", border:"none", cursor:"pointer",
                background:tab===t.id?"rgba(124,58,237,0.14)":"transparent",
                color:tab===t.id?"#a78bfa":"rgba(255,255,255,0.27)",
                fontSize:9, fontWeight:700, letterSpacing:"0.09em",
                borderBottom:tab===t.id?"2px solid #7c3aed":"2px solid transparent",
                transition:"all 0.14s", whiteSpace:"nowrap", fontFamily:F.panel,
                scrollSnapAlign:"start",
              }}>
                <span style={{ marginRight:4 }}>{t.icon}</span>{t.label}
              </button>
            ))}
          </div>

          <div style={{ padding:"14px 15px", minHeight:400 }}>

            {/* ══════ EMOTES ══════ */}
            {tab==="emotes" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                <div style={{ display:"flex", gap:7, marginBottom:10 }}>
                  <input value={search} onChange={e=>setSearch(e.target.value)}
                    placeholder="🔍 Search emotes..." style={{ ...inp, flex:1 }} />
                  <button className="ks-btn" onClick={toggleLoop} style={{
                    ...btn(loop?"#7c3aed":"#374151",true), padding:"8px 11px",
                    borderColor:loop?"rgba(124,58,237,0.4)":"rgba(255,255,255,0.08)",
                  }}>🔁 {loop?"ON":"OFF"}</button>
                </div>

                {currentEmote && (
                  <div style={{
                    background:"rgba(124,58,237,0.09)", border:"1px solid rgba(124,58,237,0.25)",
                    borderRadius:9, padding:"8px 12px", marginBottom:10,
                    display:"flex", alignItems:"center", justifyContent:"space-between",
                    animation:"ks-in 0.15s ease",
                  }}>
                    <div>
                      <span style={{ color:"#c4b5fd", fontSize:13, fontWeight:700 }}>▶ {currentEmote}</span>
                      <div style={{ display:"flex", gap:6, marginTop:2 }}>
                        {loop && <span style={{ color:"rgba(255,255,255,0.3)", fontSize:9 }}>🔁 LOOP</span>}
                        {slowmoOn && <span style={{ color:"#67e8f9", fontSize:9 }}>🐢 {slowmo}×</span>}
                        <span style={{ color:"rgba(255,255,255,0.2)", fontSize:9, fontFamily:F.mono }}>
                          ID:{EMOTE_IDS[currentEmote]||"?"}
                        </span>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:6 }}>
                      {syncActive && (
                        <button className="ks-btn" onClick={() => syncBroadcast(currentEmote)} style={btn("#4ade80",true,true)}>🔗 SYNC</button>
                      )}
                      <button className="ks-btn" onClick={stopEmote} style={btn("#f87171",true,true)}>⏹</button>
                    </div>
                  </div>
                )}

                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:5, maxHeight:270, overflowY:"auto", paddingRight:3 }}>
                  {filteredEmotes.map(e => (
                    <button key={e} className="ks-emote" onClick={() => playEmote(e)} style={{
                      padding:"7px 4px", borderRadius:8, cursor:"pointer",
                      border:currentEmote===e?"1px solid rgba(124,58,237,0.5)":"1px solid rgba(255,255,255,0.055)",
                      background:currentEmote===e?"rgba(124,58,237,0.16)":"rgba(255,255,255,0.022)",
                      color:currentEmote===e?"#c4b5fd":"rgba(255,255,255,0.55)",
                      fontSize:10, fontWeight:600, letterSpacing:"0.03em",
                      whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis",
                      transition:"all 0.12s", fontFamily:F.panel,
                    }}>{e}</button>
                  ))}
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginTop:7 }}>
                  <span style={{ color:"rgba(255,255,255,0.16)", fontSize:10 }}>{filteredEmotes.length} emotes</span>
                  {slowmoOn && <span style={{ color:"#67e8f9", fontSize:10, fontWeight:700, animation:"ks-float 2s infinite" }}>🐢 {slowmo}× ACTIVE</span>}
                </div>
              </div>
            )}

            {/* ══════ SYNC ══════ */}
            {tab==="sync" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                <Card style={{ marginBottom:11, borderColor:syncActive?"rgba(74,222,128,0.2)":"undefined" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                    <div>
                      <div style={{ color:"#fff", fontWeight:700, fontSize:14 }}>Emote Sync</div>
                      <div style={{ color:"rgba(255,255,255,0.3)", fontSize:10, marginTop:1 }}>Share code · mirror emotes live</div>
                    </div>
                    <div style={{ width:10, height:10, borderRadius:"50%",
                      background:syncActive?"#4ade80":"#374151",
                      boxShadow:syncActive?"0 0 9px #4ade80":"none",
                      animation:syncActive?"ks-pulse 1.4s infinite":"none" }} />
                  </div>
                  <Lbl>YOUR CODE</Lbl>
                  <div style={{ display:"flex", gap:7 }}>
                    <div style={{
                      flex:1, padding:"10px", borderRadius:8,
                      background:"rgba(0,0,0,0.45)", border:"1px solid rgba(124,58,237,0.3)",
                      color:"#c4b5fd", fontFamily:F.mono, fontSize:22, fontWeight:700,
                      letterSpacing:"0.35em", textAlign:"center",
                    }}>{syncCode}</div>
                    <button className="ks-btn" onClick={newSyncCode} style={btn("#374151",true)}>↻</button>
                  </div>
                  <button className="ks-btn" onClick={toggleSync} style={{
                    ...btn(syncActive?"#f87171":"#4ade80"), width:"100%", marginTop:9, textAlign:"center",
                  }}>{syncActive?"⏹ END SESSION":"▶ START SESSION"}</button>
                </Card>

                <Card style={{ marginBottom:11 }}>
                  <Lbl>JOIN SESSION</Lbl>
                  <div style={{ display:"flex", gap:7 }}>
                    <input value={joinCode} onChange={e=>setJoinCode(e.target.value.toUpperCase())}
                      placeholder="4-letter code..." maxLength={4}
                      style={{ ...inp, flex:1, letterSpacing:"0.25em", fontWeight:700, fontSize:15, fontFamily:F.mono }} />
                    <button className="ks-btn" onClick={joinSync} style={btn()}>JOIN</button>
                  </div>
                </Card>

                {/* NEARBY PLAYERS - emote copy */}
                <Card style={{ marginBottom:11 }}>
                  <Lbl>NEARBY PLAYERS — COPY EMOTE</Lbl>
                  <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                    {NEARBY_PLAYERS.map((p,i) => (
                      <div key={i} className="ks-player" onClick={() => copyEmoteFromPlayer(p)} style={{
                        display:"flex", alignItems:"center", justifyContent:"space-between",
                        padding:"7px 10px", borderRadius:8, cursor:"pointer",
                        background:"rgba(255,255,255,0.022)", border:"1px solid rgba(255,255,255,0.06)",
                        transition:"all 0.13s",
                      }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                          <div style={{ width:8, height:8, borderRadius:"50%", background:"#4ade80", boxShadow:"0 0 5px #4ade80", animation:"ks-pulse 2s infinite" }} />
                          <div>
                            <div style={{ color:"#fff", fontSize:11, fontWeight:700 }}>{p.name}</div>
                            <div style={{ color:"rgba(255,255,255,0.3)", fontSize:9, marginTop:1 }}>
                              💃 <span style={{ color:"#c4b5fd" }}>{p.emote}</span> · {p.dist}
                            </div>
                          </div>
                        </div>
                        <button className="ks-btn" onClick={e=>{e.stopPropagation();copyEmoteFromPlayer(p);}} style={btn("#38bdf8",true,true)}>📋 COPY</button>
                      </div>
                    ))}
                  </div>
                  <div style={{ color:"rgba(255,255,255,0.18)", fontSize:9, marginTop:7, textAlign:"center" }}>
                    Walk up to a player → click COPY to mirror their emote
                  </div>
                </Card>

                <Card>
                  <Lbl>IN SESSION ({syncPlayers.length})</Lbl>
                  <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                    {syncPlayers.map((p,i) => (
                      <div key={i} style={{
                        display:"flex", alignItems:"center", justifyContent:"space-between",
                        padding:"6px 10px", borderRadius:7,
                        background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.055)",
                      }}>
                        <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                          <div style={{ width:7, height:7, borderRadius:"50%", background:"#4ade80",
                            boxShadow:"0 0 5px #4ade80", animation:"ks-pulse 2s infinite" }} />
                          <span style={{ color:"#fff", fontSize:12, fontWeight:600 }}>{p}</span>
                        </div>
                        {i===0
                          ? <span style={{ color:"#facc15", fontSize:9, fontWeight:700 }}>HOST</span>
                          : <button className="ks-btn" onClick={() => kickPlayer(p,i)} style={btn("#f87171",true,true)}>KICK</button>
                        }
                      </div>
                    ))}
                  </div>
                  {syncEmote && (
                    <div style={{ marginTop:9, padding:"7px 10px", borderRadius:8,
                      background:"rgba(74,222,128,0.07)", border:"1px solid rgba(74,222,128,0.2)",
                      display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <span style={{ color:"#4ade80", fontSize:11, fontWeight:700 }}>🔗 Synced: {syncEmote}</span>
                      <button className="ks-btn" onClick={() => { setSyncEmote(null); toast("info","Sync stopped"); }} style={btn("#f87171",true,true)}>STOP</button>
                    </div>
                  )}
                </Card>
              </div>
            )}

            {/* ══════ SPEED ══════ */}
            {tab==="speed" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                <div style={{ textAlign:"center", padding:"12px 0 8px" }}>
                  <BigNum val={speed} color1="#a78bfa" color2="#f472b6" />
                  <div style={{ color:"rgba(255,255,255,0.22)", fontSize:10, letterSpacing:"0.2em", marginTop:4 }}>
                    WALKSPEED {speedLocked?"🔒 LOCKED":""}
                  </div>
                </div>
                <input type="range" min={0} max={500} value={speed}
                  onChange={e=>setSpeed(Number(e.target.value))}
                  onMouseUp={e=>applySpeed(Number(e.target.value))}
                  style={{ width:"100%", accentColor:"#7c3aed", cursor:"pointer", marginBottom:12 }} />
                <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:6, marginBottom:12 }}>
                  {SPEED_PRESETS.map(p=>(
                    <button key={p.label} className="ks-btn" onClick={() => applySpeed(p.value)} style={{
                      padding:"10px 0", borderRadius:9, cursor:"pointer", transition:"all 0.13s", fontFamily:F.panel,
                      border:speed===p.value?`1px solid ${p.color}55`:"1px solid rgba(255,255,255,0.07)",
                      background:speed===p.value?`${p.color}18`:"rgba(255,255,255,0.022)",
                      color:speed===p.value?p.color:"rgba(255,255,255,0.4)",
                    }}>
                      <div style={{ fontSize:14 }}>{p.icon}</div>
                      <div style={{ fontSize:8, letterSpacing:"0.1em", fontWeight:700, marginTop:2 }}>{p.label}</div>
                      <div style={{ fontSize:14, fontWeight:700 }}>{p.value}</div>
                    </button>
                  ))}
                </div>
                <div style={{ display:"flex", gap:7, marginBottom:9 }}>
                  <input value={customSpeed} onChange={e=>setCustomSpd(e.target.value)}
                    placeholder="Custom value (0–500)..." style={{ ...inp, flex:1 }} />
                  <button className="ks-btn" onClick={() => { if(customSpeed) applySpeed(Number(customSpeed)); }} style={btn()}>SET</button>
                </div>
                <HR />
                <Lbl>SET ANOTHER PLAYER'S SPEED</Lbl>
                <div style={{ display:"flex", gap:7, marginBottom:9 }}>
                  <input value={playerTarget} onChange={e=>setPlayerTarget(e.target.value)}
                    placeholder="Player name..." style={{ ...inp, flex:1 }} />
                  <button className="ks-btn" onClick={setPlayerSpeed} style={btn("#facc15")}>APPLY</button>
                </div>
                <div style={{ display:"flex", gap:7 }}>
                  <button className="ks-btn" onClick={() => { setSpeedLock(!speedLocked); toast(speedLocked?"warn":"success",speedLocked?`🔓 Speed unlocked`:`🔒 Locked at ${speed}`,speedLocked?"":"Persists after respawn"); }} style={{ ...btn(speedLocked?"#4ade80":"#374151",true), flex:1 }}>
                    {speedLocked?"🔒 LOCKED":"🔓 LOCK"}
                  </button>
                  <button className="ks-btn" onClick={resetSpeed} style={{ ...btn("#f87171",true), flex:1 }}>↺ RESET</button>
                </div>
              </div>
            )}

            {/* ══════ SLOW-MO ══════ */}
            {tab==="slowmo" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                <Card style={{ textAlign:"center", marginBottom:14, borderColor:slowmoOn?"rgba(103,232,249,0.3)":"undefined" }}>
                  <div style={{ animation:slowmoOn?"ks-float 2s infinite":"none" }}>
                    <BigNum val={`${slowmo}×`} color1="#67e8f9" color2="#818cf8" />
                  </div>
                  <div style={{ color:"rgba(255,255,255,0.28)", fontSize:10, letterSpacing:"0.2em", marginTop:4 }}>
                    ANIMATION SPEED {slowmoOn?"🐢 ACTIVE":"(NORMAL)"}
                  </div>
                </Card>
                <input type="range" min={0.05} max={2} step={0.05} value={slowmo}
                  onChange={e=>setSlowmo(parseFloat(e.target.value))}
                  onMouseUp={e=>applySlowmo(parseFloat(e.target.value))}
                  style={{ width:"100%", accentColor:"#67e8f9", cursor:"pointer", marginBottom:12 }} />
                <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:6, marginBottom:12 }}>
                  {SLOWMO_PRESETS.map(p=>(
                    <button key={p.label} className="ks-btn" onClick={() => applySlowmo(p.value)} style={{
                      padding:"10px 0", borderRadius:9, cursor:"pointer", transition:"all 0.13s", fontFamily:F.panel,
                      border:slowmo===p.value?"1px solid rgba(103,232,249,0.4)":"1px solid rgba(255,255,255,0.07)",
                      background:slowmo===p.value?"rgba(103,232,249,0.1)":"rgba(255,255,255,0.022)",
                      color:slowmo===p.value?"#67e8f9":"rgba(255,255,255,0.4)", fontWeight:700,
                    }}>
                      <div style={{ fontSize:14 }}>{p.icon}</div>
                      <div style={{ fontSize:10, marginTop:2 }}>{p.label}</div>
                    </button>
                  ))}
                </div>
                <Card style={{ marginBottom:12 }}>
                  <Lbl>HOW IT WORKS</Lbl>
                  <div style={{ color:"rgba(255,255,255,0.45)", fontSize:11, lineHeight:1.8 }}>
                    Uses <span style={{ color:"#a78bfa", fontFamily:F.mono, fontSize:10 }}>AnimationTrack:AdjustSpeed()</span> on all playing tracks.
                    Set <span style={{ color:"#67e8f9" }}>0.1×</span> for cinematic slow-mo or <span style={{ color:"#c084fc" }}>2×</span> for hyper mode. Works with every emote.
                  </div>
                </Card>
                <div style={{ display:"flex", gap:7 }}>
                  <button className="ks-btn" onClick={() => applySlowmo(0.1)} style={{ ...btn("#67e8f9",true), flex:1 }}>🐌 ULTRA</button>
                  <button className="ks-btn" onClick={() => applySlowmo(0.25)} style={{ ...btn("#67e8f9",true), flex:1 }}>🐢 SLOW</button>
                  <button className="ks-btn" onClick={() => applySlowmo(1.0)} style={{ ...btn("#f87171",true), flex:1 }}>↺ NORMAL</button>
                </div>
              </div>
            )}

            {/* ══════ HEIGHT ══════ */}
            {tab==="height" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                {/* Visual character preview */}
                <div style={{ display:"flex", justifyContent:"center", alignItems:"flex-end", marginBottom:16, height:90, gap:20 }}>
                  {[0.5,0.75,1.0,1.35,2.0].map(h => {
                    const isActive = Math.abs(height-h)<0.01;
                    const barH = h*44;
                    const p = HEIGHT_PRESETS.find(x=>x.value===h);
                    return (
                      <div key={h} onClick={() => applyHeight(h)} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:4, cursor:"pointer" }}>
                        <div style={{
                          width: isActive?18:14, height:barH,
                          borderRadius:isActive?6:4,
                          background: isActive?`linear-gradient(180deg,${p.color},${p.color}66)`:"rgba(255,255,255,0.1)",
                          boxShadow: isActive?`0 0 12px ${p.color}66`:"none",
                          transition:"all 0.2s",
                          border: isActive?`1px solid ${p.color}66`:"1px solid rgba(255,255,255,0.06)",
                        }} />
                        <div style={{ fontSize:isActive?11:9, color:isActive?p.color:"rgba(255,255,255,0.25)", fontWeight:700, transition:"all 0.2s" }}>{h}×</div>
                      </div>
                    );
                  })}
                </div>

                <Card style={{ textAlign:"center", marginBottom:14, borderColor:height!==1.0?"rgba(167,139,250,0.3)":"undefined" }}>
                  <div style={{ animation:height!==1.0?"ks-float 2s infinite":"none" }}>
                    <BigNum val={`${height}×`} color1="#a78bfa" color2="#c084fc" />
                  </div>
                  <div style={{ color:"rgba(255,255,255,0.28)", fontSize:10, letterSpacing:"0.2em", marginTop:4 }}>
                    CHARACTER HEIGHT {heightLocked?"🔒 LOCKED":height===1.0?"(NORMAL)":"ACTIVE"}
                  </div>
                </Card>

                <input type="range" min={0.1} max={3.0} step={0.05} value={height}
                  onChange={e=>setHeight(parseFloat(e.target.value))}
                  onMouseUp={e=>applyHeight(parseFloat(e.target.value))}
                  style={{ width:"100%", accentColor:"#a78bfa", cursor:"pointer", marginBottom:12 }} />

                <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:6, marginBottom:12 }}>
                  {HEIGHT_PRESETS.map(p=>(
                    <button key={p.label} className="ks-btn" onClick={() => applyHeight(p.value)} style={{
                      padding:"10px 0", borderRadius:9, cursor:"pointer", transition:"all 0.13s", fontFamily:F.panel,
                      border:Math.abs(height-p.value)<0.01?`1px solid ${p.color}55`:"1px solid rgba(255,255,255,0.07)",
                      background:Math.abs(height-p.value)<0.01?`${p.color}18`:"rgba(255,255,255,0.022)",
                      color:Math.abs(height-p.value)<0.01?p.color:"rgba(255,255,255,0.4)",
                    }}>
                      <div style={{ fontSize:14 }}>{p.icon}</div>
                      <div style={{ fontSize:8, letterSpacing:"0.1em", fontWeight:700, marginTop:2 }}>{p.label}</div>
                      <div style={{ fontSize:13, fontWeight:700 }}>{p.value}×</div>
                    </button>
                  ))}
                </div>

                <div style={{ display:"flex", gap:7, marginBottom:9 }}>
                  <input value={customHeight} onChange={e=>setCustomH(e.target.value)}
                    placeholder="Custom scale (e.g. 1.5)..." style={{ ...inp, flex:1 }} />
                  <button className="ks-btn" onClick={() => { if(customHeight) applyHeight(parseFloat(customHeight)); }} style={btn()}>SET</button>
                </div>

                <HR />
                <Lbl>HOW IT WORKS</Lbl>
                <Card style={{ marginBottom:12 }}>
                  <div style={{ color:"rgba(255,255,255,0.45)", fontSize:11, lineHeight:1.8 }}>
                    Scales <span style={{ color:"#a78bfa", fontFamily:F.mono, fontSize:10 }}>HumanoidRootPart</span> and body parts via{" "}
                    <span style={{ color:"#a78bfa", fontFamily:F.mono, fontSize:10 }}>BodyHeightScale</span> /
                    {" "}<span style={{ color:"#a78bfa", fontFamily:F.mono, fontSize:10 }}>BodyDepthScale</span>.
                    Works with R6 and R15. Lock to persist through respawns.
                  </div>
                </Card>

                <HR />
                <Lbl>SET ANOTHER PLAYER'S HEIGHT</Lbl>
                <div style={{ display:"flex", gap:7, marginBottom:9 }}>
                  <input value={playerTarget} onChange={e=>setPlayerTarget(e.target.value)}
                    placeholder="Player name..." style={{ ...inp, flex:1 }} />
                  <button className="ks-btn" onClick={() => {
                    if(!playerTarget){ toast("error","No player","Enter a player name"); return; }
                    toast("height",`${playerTarget} → height ${height}×`,"Applied remotely"); setPlayerTarget("");
                  }} style={btn("#facc15")}>APPLY</button>
                </div>

                <div style={{ display:"flex", gap:7 }}>
                  <button className="ks-btn" onClick={toggleHeightLock} style={{ ...btn(heightLocked?"#a78bfa":"#374151",true), flex:1 }}>
                    {heightLocked?"🔒 LOCKED":"🔓 LOCK HEIGHT"}
                  </button>
                  <button className="ks-btn" onClick={resetHeight} style={{ ...btn("#f87171",true), flex:1 }}>↺ RESET</button>
                </div>
              </div>
            )}

            {/* ══════ OUTFITS ══════ */}
            {tab==="outfit" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                {selectedOutfit && (
                  <div style={{
                    background:`linear-gradient(135deg,${selectedOutfit.color}18,${selectedOutfit.color}06)`,
                    border:`1px solid ${selectedOutfit.color}44`, borderRadius:10,
                    padding:"9px 12px", marginBottom:10,
                    display:"flex", alignItems:"center", justifyContent:"space-between",
                    animation:"ks-in 0.15s ease",
                  }}>
                    <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                      <span style={{ fontSize:22 }}>{selectedOutfit.emoji}</span>
                      <div>
                        <div style={{ color:"#fff", fontWeight:700, fontSize:12 }}>
                          Wearing: <span style={{ color:selectedOutfit.color }}>{selectedOutfit.name}</span>
                        </div>
                        <div style={{ display:"flex", gap:4, marginTop:3 }}>
                          {selectedOutfit.tags.map(t=>(
                            <span key={t} style={{ color:"rgba(255,255,255,0.3)", fontSize:8, background:"rgba(255,255,255,0.04)", borderRadius:4, padding:"1px 6px" }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:5 }}>
                      <button className="ks-btn" onClick={() => saveOutfit(selectedOutfit)} style={btn("#facc15",true,true)}>💾</button>
                      <button className="ks-btn" onClick={() => { setSelectedOut(null); toast("info","Outfit removed"); }} style={btn("#f87171",true,true)}>✕</button>
                    </div>
                  </div>
                )}

                <div style={{ display:"flex", gap:7, marginBottom:9 }}>
                  <input value={outfitSearch} onChange={e=>setOutfitSearch(e.target.value)}
                    placeholder="🔍 Search outfits..." style={{ ...inp, flex:1 }} />
                </div>

                <div style={{ display:"flex", gap:5, marginBottom:9, overflowX:"auto", paddingBottom:3 }}>
                  {allTags.map(t=>(
                    <button key={t} onClick={() => { setOutfitTag(t); toast("info",`Filter: ${t}`,"Outfit catalog filtered"); }} style={{
                      padding:"4px 10px", borderRadius:20, fontSize:10, fontWeight:700, cursor:"pointer", fontFamily:F.panel,
                      border:outfitTag===t?"1px solid rgba(124,58,237,0.4)":"1px solid rgba(255,255,255,0.07)",
                      background:outfitTag===t?"rgba(124,58,237,0.16)":"rgba(255,255,255,0.025)",
                      color:outfitTag===t?"#a78bfa":"rgba(255,255,255,0.35)",
                      whiteSpace:"nowrap", transition:"all 0.13s",
                    }}>{t}</button>
                  ))}
                </div>

                <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:6, maxHeight:160, overflowY:"auto", marginBottom:11 }}>
                  {filteredOutfits.map(o=>(
                    <button key={o.id} className="ks-outfit" onClick={() => wearOutfit(o)} style={{
                      padding:"10px", borderRadius:9, cursor:"pointer", textAlign:"left",
                      border:selectedOutfit?.id===o.id?`1px solid ${o.color}55`:"1px solid rgba(255,255,255,0.07)",
                      background:selectedOutfit?.id===o.id?`${o.color}15`:"rgba(255,255,255,0.022)",
                      transition:"all 0.13s", fontFamily:F.panel,
                    }}>
                      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:4 }}>
                        <span style={{ fontSize:18 }}>{o.emoji}</span>
                        <div style={{ width:7, height:7, borderRadius:"50%", background:o.color, boxShadow:`0 0 5px ${o.color}` }} />
                      </div>
                      <div style={{ color:"#fff", fontSize:11, fontWeight:700 }}>{o.name}</div>
                      <div style={{ display:"flex", gap:3, marginTop:4, flexWrap:"wrap" }}>
                        {o.tags.map(t=>(
                          <span key={t} style={{ color:"rgba(255,255,255,0.25)", fontSize:8, background:"rgba(255,255,255,0.04)", borderRadius:4, padding:"1px 5px" }}>{t}</span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>

                <HR />

                {/* OUTFIT COPY FROM NEARBY PLAYERS */}
                <Lbl>📋 COPY OUTFIT FROM NEARBY PLAYER</Lbl>
                <div style={{ display:"flex", flexDirection:"column", gap:5, marginBottom:11 }}>
                  {NEARBY_PLAYERS.map((p,i)=>(
                    <div key={i} className="ks-player" style={{
                      display:"flex", alignItems:"center", justifyContent:"space-between",
                      padding:"7px 10px", borderRadius:8,
                      background:"rgba(255,255,255,0.022)", border:"1px solid rgba(255,255,255,0.06)",
                      transition:"all 0.13s", cursor:"pointer",
                    }}>
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ fontSize:18 }}>{p.outfitEmoji}</span>
                        <div>
                          <div style={{ color:"#fff", fontSize:11, fontWeight:700 }}>{p.name}</div>
                          <div style={{ color:"rgba(255,255,255,0.3)", fontSize:9, marginTop:1 }}>
                            👗 <span style={{ color:p.outfitColor }}>{p.outfit}</span> · {p.dist}
                          </div>
                        </div>
                      </div>
                      <button className="ks-btn" onClick={() => copyOutfitFromPlayer(p)} style={btn("#38bdf8",true,true)}>📋 COPY</button>
                    </div>
                  ))}
                </div>

                {savedOutfits.length>0 && <>
                  <Lbl>SAVED ({savedOutfits.length})</Lbl>
                  <div style={{ display:"flex", gap:6, overflowX:"auto", marginBottom:11, paddingBottom:3 }}>
                    {savedOutfits.map(o=>(
                      <button key={o.id} className="ks-btn" onClick={() => wearOutfit(o)} style={{
                        padding:"6px 10px", borderRadius:8, border:`1px solid ${o.color}44`,
                        background:`${o.color}0f`, color:"#fff", cursor:"pointer",
                        fontSize:10, fontWeight:700, whiteSpace:"nowrap", flexShrink:0, fontFamily:F.panel,
                      }}>{o.emoji} {o.name}</button>
                    ))}
                  </div>
                </>}

                <HR />
                <Lbl>ADD CUSTOM OUTFIT</Lbl>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  <input value={customOutfit.name} onChange={e=>setCustomOutfit(p=>({...p,name:e.target.value}))}
                    placeholder="Outfit name..." style={inp} />
                  <input value={customOutfit.ids} onChange={e=>setCustomOutfit(p=>({...p,ids:e.target.value}))}
                    placeholder="Asset IDs (e.g. 123456, 789012)" style={inp} />
                  <button className="ks-btn" onClick={addCustomOutfit} style={btn()}>✨ SAVE OUTFIT</button>
                </div>
              </div>
            )}


            {/* ══════ SWAG ══════ */}
            {tab==="swag" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>

                {/* Equipped bar */}
                {equippedSwag.length > 0 && (
                  <div style={{
                    background:"rgba(251,191,36,0.06)", border:"1px solid rgba(251,191,36,0.2)",
                    borderRadius:10, padding:"9px 12px", marginBottom:11,
                    animation:"ks-in 0.15s ease",
                  }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:7 }}>
                      <Lbl style={{ marginBottom:0 }}>EQUIPPED ({equippedSwag.length})</Lbl>
                      <button className="ks-btn" onClick={removeAllSwag} style={btn("#f87171",true,true)}>REMOVE ALL</button>
                    </div>
                    <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                      {equippedSwag.map(item => {
                        const r = RARITY_COLORS[item.rarity];
                        return (
                          <div key={item.id} onClick={() => equipSwag(item)} style={{
                            display:"flex", alignItems:"center", gap:6,
                            padding:"5px 10px", borderRadius:8, cursor:"pointer",
                            background:`${item.color}14`, border:`1px solid ${item.color}44`,
                            transition:"all 0.13s",
                          }}>
                            <span style={{ fontSize:15 }}>{item.emoji}</span>
                            <div>
                              <div style={{ color:"#fff", fontSize:10, fontWeight:700, lineHeight:1 }}>{item.name}</div>
                              <div style={{ color:r.color, fontSize:8, fontWeight:700, letterSpacing:"0.1em" }}>{r.label}</div>
                            </div>
                            {/* effect pulse dot */}
                            <div style={{
                              width:6, height:6, borderRadius:"50%",
                              background:item.effectColor,
                              boxShadow:`0 0 6px ${item.effectColor}`,
                              animation:"ks-pulse 1.2s infinite",
                            }} />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Search */}
                <div style={{ display:"flex", gap:7, marginBottom:9 }}>
                  <input value={swagSearch} onChange={e=>setSwagSearch(e.target.value)}
                    placeholder="🔍 Search accessories..." style={{ ...inp, flex:1 }} />
                </div>

                {/* Category filter */}
                <div style={{ display:"flex", gap:5, marginBottom:10, overflowX:"auto", paddingBottom:2 }}>
                  {SWAG_CATS.map(c => (
                    <button key={c.id} onClick={() => { setSwagCat(c.id); toast("info",`${c.icon} ${c.label}`,"Filter applied"); }} style={{
                      padding:"4px 11px", borderRadius:20, fontSize:10, fontWeight:700, cursor:"pointer",
                      border:swagCat===c.id?"1px solid rgba(251,191,36,0.45)":"1px solid rgba(255,255,255,0.07)",
                      background:swagCat===c.id?"rgba(251,191,36,0.12)":"rgba(255,255,255,0.025)",
                      color:swagCat===c.id?"#fbbf24":"rgba(255,255,255,0.35)",
                      whiteSpace:"nowrap", fontFamily:F.panel, transition:"all 0.13s",
                    }}>{c.icon} {c.label}</button>
                  ))}
                </div>

                {/* Item grid */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:7, maxHeight:320, overflowY:"auto", paddingRight:3 }}>
                  {SWAG_ITEMS
                    .filter(x=>(swagCat==="all"||x.cat===swagCat) && x.name.toLowerCase().includes(swagSearch.toLowerCase()))
                    .map(item => {
                      const equipped = !!equippedSwag.find(x=>x.id===item.id);
                      const r = RARITY_COLORS[item.rarity];
                      return (
                        <button key={item.id} className="ks-outfit" onClick={() => equipSwag(item)} style={{
                          padding:"12px", borderRadius:10, cursor:"pointer", textAlign:"left",
                          border:equipped?`1px solid ${item.color}66`:"1px solid rgba(255,255,255,0.07)",
                          background:equipped?`${item.color}14`:"rgba(255,255,255,0.025)",
                          transition:"all 0.14s", fontFamily:F.panel, position:"relative", overflow:"hidden",
                        }}>
                          {/* rarity stripe top */}
                          <div style={{
                            position:"absolute", top:0, left:0, right:0, height:2,
                            background:`linear-gradient(90deg,${r.color},${r.color}44)`,
                            opacity: equipped?1:0.4,
                          }} />

                          {/* header row */}
                          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                            <span style={{ fontSize:24 }}>{item.emoji}</span>
                            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:3 }}>
                              <span style={{
                                fontSize:8, fontWeight:700, letterSpacing:"0.1em", padding:"2px 6px",
                                borderRadius:4, background:`${r.color}22`, color:r.color, border:`1px solid ${r.color}44`,
                              }}>{r.label}</span>
                              {equipped && (
                                <span style={{ fontSize:8, color:"#4ade80", fontWeight:700 }}>✓ ON</span>
                              )}
                            </div>
                          </div>

                          <div style={{ color:"#fff", fontSize:11, fontWeight:700, marginBottom:3 }}>{item.name}</div>
                          <div style={{ color:"rgba(255,255,255,0.38)", fontSize:10, lineHeight:1.5, marginBottom:7 }}>{item.desc}</div>

                          {/* effect badge */}
                          <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                            <div style={{
                              width:7, height:7, borderRadius:"50%",
                              background:item.effectColor,
                              boxShadow:`0 0 5px ${item.effectColor}`,
                              animation: equipped?"ks-pulse 1s infinite":"none",
                            }} />
                            <span style={{ color:item.effectColor, fontSize:9, fontWeight:700, letterSpacing:"0.1em" }}>
                              {item.effect.toUpperCase()} EFFECT
                            </span>
                          </div>
                        </button>
                      );
                  })}
                </div>

                <HR />

                {/* Lua output for equipped items */}
                {equippedSwag.length > 0 && (
                  <div>
                    <Lbl>LUA — EQUIP ALL SELECTED</Lbl>
                    <div style={{
                      background:"rgba(0,0,0,0.55)", border:"1px solid rgba(251,191,36,0.2)",
                      borderRadius:9, padding:"10px 12px", maxHeight:130, overflowY:"auto",
                    }}>
                      <pre style={{ color:"#fbbf24", fontSize:10, margin:0, whiteSpace:"pre-wrap", lineHeight:1.8, fontFamily:F.mono }}>
{equippedSwag.map(item =>
  `-- ${item.emoji} ${item.name} (${RARITY_COLORS[item.rarity].label})
EmoteLoader:EquipAccessory("${item.luaId}")`
).join("\n\n")}
                      </pre>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ══════ SHIELD ══════ */}
            {tab==="shield" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                <Card style={{ textAlign:"center", marginBottom:12, borderColor:shieldActive?"rgba(124,58,237,0.28)":"undefined" }}>
                  <div style={{ fontSize:46, animation:"ks-float 2.5s infinite" }}>{shieldEmoji}</div>
                  <div style={{
                    color:"#facc15", fontWeight:700, fontSize:15, letterSpacing:"0.15em",
                    textShadow:"0 0 14px rgba(250,204,21,0.45)", marginTop:5, fontFamily:F.head,
                  }}>{shieldLabel||"ADMIN"}</div>
                  <div style={{ color:"rgba(255,255,255,0.22)", fontSize:9, marginTop:4 }}>Visible above head · all players</div>
                </Card>
                <Lbl>EMOJI</Lbl>
                <div style={{ display:"flex", gap:5, flexWrap:"wrap", marginBottom:12 }}>
                  {SHIELD_EMOJIS.map(e=>(
                    <button key={e} onClick={() => { setShieldEmoji(e); toast("shield",`Emoji → ${e}`,"Shield updated"); }} style={{
                      width:36, height:36, borderRadius:8, fontSize:19, cursor:"pointer",
                      border:shieldEmoji===e?"1px solid rgba(124,58,237,0.5)":"1px solid rgba(255,255,255,0.07)",
                      background:shieldEmoji===e?"rgba(124,58,237,0.18)":"rgba(255,255,255,0.025)",
                      transition:"all 0.12s",
                    }}>{e}</button>
                  ))}
                </div>
                <Lbl>LABEL TEXT</Lbl>
                <input value={shieldLabel} onChange={e=>setShieldLabel(e.target.value)}
                  onBlur={() => toast("shield","Label updated",shieldLabel||"(empty)")}
                  placeholder="ADMIN" style={{ ...inp, marginBottom:12, fontWeight:700, letterSpacing:"0.12em" }} />
                <HR />
                <Lbl>GIVE / REMOVE SHIELD</Lbl>
                <div style={{ display:"flex", gap:7, marginBottom:8 }}>
                  <input value={playerTarget} onChange={e=>setPlayerTarget(e.target.value)}
                    placeholder="Player name..." style={{ ...inp, flex:1 }} />
                  <button className="ks-btn" onClick={giveShield} style={btn("#4ade80")}>GIVE</button>
                  <button className="ks-btn" onClick={removeShield} style={btn("#f87171",true)}>TAKE</button>
                </div>
                <div style={{ display:"flex", gap:7 }}>
                  <button className="ks-btn" onClick={applyShield} style={{ ...btn(), flex:1 }}>⚡ APPLY</button>
                  <button className="ks-btn" onClick={toggleShieldVisible} style={{ ...btn(shieldActive?"#f87171":"#4ade80",true), flex:1 }}>
                    {shieldActive?"👁 HIDE":"👁 SHOW"}
                  </button>
                </div>
              </div>
            )}

            {/* ══════ CONSOLE ══════ */}
            {tab==="console" && (
              <div style={{ animation:"ks-in 0.18s ease" }}>
                <Lbl>LUA OUTPUT</Lbl>
                <div style={{ background:"rgba(0,0,0,0.6)", border:"1px solid rgba(124,58,237,0.18)", borderRadius:9, padding:"10px 13px", marginBottom:12, minHeight:52 }}>
                  <pre style={{ color:"#a78bfa", fontSize:11, margin:0, whiteSpace:"pre-wrap", lineHeight:1.8, fontFamily:F.mono }}>{luaFor()}</pre>
                </div>
                <Lbl>ACTIVITY LOG ({logs.length})</Lbl>
                <div style={{ background:"rgba(0,0,0,0.45)", border:"1px solid rgba(255,255,255,0.05)", borderRadius:9, padding:"8px 10px", height:270, overflowY:"auto" }}>
                  {logs.map((l,i)=>(
                    <div key={i} style={{
                      padding:"3px 0", borderBottom:"1px solid rgba(255,255,255,0.022)",
                      color:l.type==="success"||l.type==="ok"?"#4ade80":l.type==="error"?"#f87171":l.type==="warn"?"#facc15":l.type==="copy"?"#38bdf8":"rgba(255,255,255,0.38)",
                      fontSize:11, lineHeight:1.6,
                    }}>
                      <span style={{ color:"rgba(255,255,255,0.16)", marginRight:7, fontFamily:F.mono, fontSize:9 }}>{l.t}</span>
                      {l.msg}
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>
                <button className="ks-btn" onClick={() => { setLogs([]); toast("info","Logs cleared"); }} style={{ ...btn("#f87171",true), width:"100%", marginTop:8 }}>
                  CLEAR LOGS
                </button>
              </div>
            )}

          </div>

          {/* FOOTER */}
          <div style={{
            borderTop:"1px solid rgba(255,255,255,0.04)",
            padding:"7px 15px", display:"flex", justifyContent:"space-between", alignItems:"center",
            background:"rgba(0,0,0,0.22)",
          }}>
            <button onClick={() => setShowCredits(true)} style={{
              background:"none", border:"none", cursor:"pointer", padding:0,
              color:"rgba(255,255,255,0.18)", fontSize:9, letterSpacing:"0.1em", fontFamily:F.panel,
            }}>
              ⚡ by <span style={{ color:"rgba(244,114,182,0.7)" }}>hustlexo</span> · KEYSTONE v6
            </button>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              {syncActive && <span style={{ color:"#4ade80", fontSize:9, fontWeight:700 }}>🔗 {syncPlayers.length}P</span>}
              {slowmoOn && <span style={{ color:"#67e8f9", fontSize:9, fontWeight:700 }}>🐢 {slowmo}×</span>}
              {height!==1.0 && <span style={{ color:"#a78bfa", fontSize:9, fontWeight:700 }}>📏 {height}×</span>}
              {equippedSwag.length>0 && <span style={{ color:"#fbbf24", fontSize:9, fontWeight:700 }}>🥊 {equippedSwag.length}</span>}
              {speedLocked && <span style={{ color:"#fb923c", fontSize:9, fontWeight:700 }}>🔒 {speed}</span>}
              <span style={{ color:"#4ade80", fontSize:9, fontWeight:700, letterSpacing:"0.12em" }}>● ONLINE</span>
            </div>
          </div>
        </>}

        {minimized && (
          <div style={{ padding:"9px 16px", color:"rgba(255,255,255,0.22)", fontSize:11, fontFamily:F.panel }}>
            Click — dot to restore
          </div>
        )}
      </div>
    </div>
  );
}
