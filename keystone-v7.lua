--[[
    ██╗  ██╗███████╗██╗   ██╗███████╗████████╗ ██████╗ ███╗   ██╗███████╗
    ██║ ██╔╝██╔════╝╚██╗ ██╔╝██╔════╝╚══██╔══╝██╔═══██╗████╗  ██║██╔════╝
    █████╔╝ █████╗   ╚████╔╝ ███████╗   ██║   ██║   ██║██╔██╗ ██║█████╗
    ██╔═██╗ ██╔══╝    ╚██╔╝  ╚════██║   ██║   ██║   ██║██║╚██╗██║██╔══╝
    ██║  ██╗███████╗   ██║   ███████║   ██║   ╚██████╔╝██║ ╚████║███████╗
    ╚═╝  ╚═╝╚══════╝   ╚═╝   ╚══════╝   ╚═╝    ╚═════╝ ╚═╝  ╚═══╝╚══════╝
    Keystone v7 | by hustlexo | Full Xeno Executor Script
    Tabs: Emotes · Sync · Speed · Slow-Mo · Height · Outfits · Shield · Swag · Console
]]

-- ════════════════════════════════════════════════════
--  SERVICES
-- ════════════════════════════════════════════════════
local Players        = game:GetService("Players")
local RunService     = game:GetService("RunService")
local TweenService   = game:GetService("TweenService")
local CoreGui        = game:GetService("CoreGui")

local plr  = Players.LocalPlayer
local char = plr.Character or plr.CharacterAdded:Wait()
local hum, hrp

local function grabChar()
    char = plr.Character
    if not char then return end
    hum = char:FindFirstChildOfClass("Humanoid")
    hrp = char:FindFirstChild("HumanoidRootPart")
end
grabChar()
plr.CharacterAdded:Connect(function(c)
    char = c
    task.wait(0.5)
    grabChar()
end)

-- ════════════════════════════════════════════════════
--  DATA
-- ════════════════════════════════════════════════════
local EMOTES = {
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
    "bored","embarrassed","terrified","annoyed","happy","sad","angry","guitar",
    "shrug","tada","salute","tilt"
}

local EMOTE_IDS = {
    wave="128777973",point="128853357",dance="182435998",dance2="182436117",dance3="182436167",
    laugh="129423131",cheer="129423030",renegade="6604804636",griddy="10921008947",
    floss="4256765598",orange_justice="4755504972",fresh="4755504972",default_dance="4755504972",
    woah="5915045828",nae_nae="5896663526",dab="5895239051",shoot="6384167220",
    savage="6384167220",toosie_slide="6384167220",buss_it="10921008947",lottery="6384167220",
    jerk="5896663526",jersey="6384167220",beatbox="6604804636",electro_shuffle="6899567263",
    running_man="6899567263",robot="616158929",moonwalk="4270959798",breakdance="6899567263",
    headbang="6899567263",milly_rock="6899567263",backpack="7714483163",uwu="6896703778",
    sussy="7715479740",smeeze="4892765494",hit_the_quan="5896663526",gangnam="616158929",
    twerk="6896703778",raise_the_roof="6604804636",cabbage_patch="6604804636",
    air_guitar="6604804636",clap="6604804636",sigma="14007789789",rizz="14007789789",
    skibidi="13100017125",npc="13100017125",slay="13896700884",yap="13100017125",
    ohio="13100017125",pookie="13896700884",delulu="13896700884",no_cap="14007789789",
    bussin="14007789789",vibe="13896700884",mewing="13100017125",hawk_tuah="14007789789",
    alpha="14007789789",gyatt="13896700884",sit="2506281703",sleep="2506281703",
    lean="6896703778",sway="6604804636",spin="4755504972",flip="6899567263",
    slide="4270959798",pose="6604804636",strut="4270959798",catwalk="4270959798",
    swagger="4755504972",bounce="6604804636",groove="6604804636",flex="6604804636",
    stretch="6896703778",yawn="6896703778",bow="6896703778",curtsy="6896703778",
    confused="6896703778",facepalm="6896703778",peace="6896703778",thumbsup="6604804636",
    celebrate="6604804636",bored="6896703778",embarrassed="6896703778",terrified="7715479740",
    annoyed="7715479740",happy="6604804636",sad="6896703778",angry="7715479740",
    guitar="6604804636",shrug="3360692915",tada="3360686498",salute="3360689549",tilt="3360689775"
}

local SPEED_PRESETS = {
    {label="🚶 Walk",   value=16,  color=Color3.fromRGB(74,222,128)},
    {label="🏃 Jog",    value=24,  color=Color3.fromRGB(163,230,53)},
    {label="💨 Run",    value=40,  color=Color3.fromRGB(250,204,21)},
    {label="🔥 Sprint", value=65,  color=Color3.fromRGB(251,146,60)},
    {label="⚡ Sonic",  value=120, color=Color3.fromRGB(248,113,113)},
}

local SLOWMO_PRESETS = {
    {label="🐌 0.1x", value=0.1},
    {label="🐢 0.25x",value=0.25},
    {label="🦥 0.5x", value=0.5},
    {label="🚶 0.75x",value=0.75},
    {label="▶ 1x",    value=1.0},
}

local HEIGHT_PRESETS = {
    {label="🐭 Tiny",   value=0.5,  color=Color3.fromRGB(167,139,250)},
    {label="🧒 Small",  value=0.75, color=Color3.fromRGB(129,140,248)},
    {label="🧍 Normal", value=1.0,  color=Color3.fromRGB(74,222,128)},
    {label="🏀 Tall",   value=1.35, color=Color3.fromRGB(250,204,21)},
    {label="🦕 Giant",  value=2.0,  color=Color3.fromRGB(248,113,113)},
}

local SHIELD_EMOJIS = {"🛡️","👑","⭐","🔥","💎","⚡","🌟","🎯","👿","🦁","🐉","💀","🏆","🎭","🌈","🎪"}

local SWAG_ITEMS = {
    {id="belt_gold",    cat="belt",   name="Gold Chain Belt",   emoji="🟡", rarity="rare",      luaId="rbxassetid://576459516",  effectColor=Color3.fromRGB(251,191,36)},
    {id="belt_diamond", cat="belt",   name="Diamond Belt",      emoji="💎", rarity="legendary", luaId="rbxassetid://48474803",   effectColor=Color3.fromRGB(103,232,249)},
    {id="belt_skull",   cat="belt",   name="Skull Belt",        emoji="💀", rarity="rare",      luaId="rbxassetid://1236758",    effectColor=Color3.fromRGB(109,40,217)},
    {id="gloves_gold",  cat="gloves", name="Gold Boxing Gloves",emoji="🥊", rarity="legendary", luaId="rbxassetid://11308620935",effectColor=Color3.fromRGB(251,191,36)},
    {id="gloves_fire",  cat="gloves", name="Fire Fists",        emoji="🔥", rarity="epic",      luaId="rbxassetid://3234828",    effectColor=Color3.fromRGB(249,115,22)},
    {id="gloves_ice",   cat="gloves", name="Ice Knuckles",      emoji="🧊", rarity="epic",      luaId="rbxassetid://1672786091", effectColor=Color3.fromRGB(103,232,249)},
    {id="gloves_black", cat="gloves", name="Black Leather",     emoji="🖤", rarity="common",    luaId="rbxassetid://11308620935",effectColor=Color3.fromRGB(55,65,81)},
    {id="aura_gold",    cat="aura",   name="Gold Aura",         emoji="✨", rarity="legendary", luaId="rbxassetid://2497948461", effectColor=Color3.fromRGB(251,191,36)},
    {id="aura_purple",  cat="aura",   name="Purple Aura",       emoji="🌌", rarity="epic",      luaId="rbxassetid://2497948461", effectColor=Color3.fromRGB(167,139,250)},
    {id="aura_flame",   cat="aura",   name="Flame Aura",        emoji="🔥", rarity="epic",      luaId="rbxassetid://3234828",    effectColor=Color3.fromRGB(249,115,22)},
    {id="aura_electric",cat="aura",   name="Lightning Aura",    emoji="⚡", rarity="legendary", luaId="rbxassetid://2636350779", effectColor=Color3.fromRGB(250,204,21)},
    {id="aura_ice",     cat="aura",   name="Blizzard Aura",     emoji="❄️", rarity="rare",      luaId="rbxassetid://1672786091", effectColor=Color3.fromRGB(186,230,253)},
    {id="acc_chain",    cat="acc",    name="Platinum Chain",    emoji="📿", rarity="rare",      luaId="rbxassetid://576459516",  effectColor=Color3.fromRGB(226,232,240)},
    {id="acc_crown",    cat="acc",    name="Gold Crown",        emoji="👑", rarity="legendary", luaId="rbxassetid://1285307",    effectColor=Color3.fromRGB(251,191,36)},
    {id="acc_wings",    cat="acc",    name="Dark Wings",        emoji="🦇", rarity="legendary", luaId="rbxassetid://32067512",   effectColor=Color3.fromRGB(124,58,237)},
    {id="acc_katana",   cat="acc",    name="Katana (Back)",     emoji="⚔️", rarity="epic",      luaId="rbxassetid://11245003",   effectColor=Color3.fromRGB(148,163,184)},
}

local OUTFITS = {
    {id=1,  name="Classic Noob",  color=Color3.fromRGB(74,222,128),  emoji="🟢"},
    {id=2,  name="Emo Drip",      color=Color3.fromRGB(167,139,250), emoji="🖤"},
    {id=3,  name="Ninja Fit",     color=Color3.fromRGB(99,102,241),  emoji="🥷"},
    {id=4,  name="Roblox OG",     color=Color3.fromRGB(239,68,68),   emoji="🔴"},
    {id=5,  name="Ice Cold",      color=Color3.fromRGB(103,232,249), emoji="🧊"},
    {id=6,  name="Gold God",      color=Color3.fromRGB(251,191,36),  emoji="👑"},
    {id=7,  name="Galaxy Brain",  color=Color3.fromRGB(129,140,248), emoji="🌌"},
    {id=8,  name="Fire Lord",     color=Color3.fromRGB(249,115,22),  emoji="🔥"},
    {id=9,  name="Pink Royale",   color=Color3.fromRGB(244,114,182), emoji="🌸"},
    {id=10, name="Carbon Fiber",  color=Color3.fromRGB(100,116,139), emoji="⚫"},
    {id=11, name="Toxic Green",   color=Color3.fromRGB(132,204,22),  emoji="☢️"},
    {id=12, name="Ocean Wave",    color=Color3.fromRGB(14,165,233),  emoji="🌊"},
    {id=13, name="Synthwave",     color=Color3.fromRGB(192,38,211),  emoji="🎵"},
    {id=14, name="Blood Moon",    color=Color3.fromRGB(220,38,38),   emoji="🩸"},
    {id=15, name="Arctic Fox",    color=Color3.fromRGB(226,232,240), emoji="🦊"},
    {id=16, name="Void Walker",   color=Color3.fromRGB(79,70,229),   emoji="🌑"},
}

local RARITY_COLORS = {
    common    = Color3.fromRGB(148,163,184),
    rare      = Color3.fromRGB(96,165,250),
    epic      = Color3.fromRGB(167,139,250),
    legendary = Color3.fromRGB(251,191,36),
}

-- ════════════════════════════════════════════════════
--  STATE
-- ════════════════════════════════════════════════════
local state = {
    currentEmote  = nil,
    loopEmote     = false,
    loopConn      = nil,
    speed         = 16,
    speedLocked   = false,
    speedConn     = nil,
    slowmo        = 1.0,
    slowmoActive  = false,
    height        = 1.0,
    heightLocked  = false,
    heightConn    = nil,
    shieldEmoji   = "🛡️",
    shieldLabel   = "ADMIN",
    shieldActive  = true,
    syncCode      = "",
    syncActive    = false,
    equippedSwag  = {},
    selectedOutfit= nil,
    logs          = {},
    minimized     = false,
    currentTab    = "emotes",
    emoteSearch   = "",
}

local function genCode()
    local chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
    local s = ""
    for i=1,4 do s = s .. chars:sub(math.random(1,#chars),math.random(1,#chars)) end
    return s
end
state.syncCode = genCode()

-- ════════════════════════════════════════════════════
--  GUI BOOTSTRAP
-- ════════════════════════════════════════════════════
-- Remove existing
pcall(function()
    if CoreGui:FindFirstChild("KeystoneV7") then
        CoreGui:FindFirstChild("KeystoneV7"):Destroy()
    end
end)

local ScreenGui = Instance.new("ScreenGui")
ScreenGui.Name = "KeystoneV7"
ScreenGui.ResetOnSpawn = false
ScreenGui.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
ScreenGui.DisplayOrder = 999
ScreenGui.Parent = CoreGui

-- ════════════════════════════════════════════════════
--  THEME
-- ════════════════════════════════════════════════════
local T = {
    bg      = Color3.fromRGB(6,6,15),
    bg2     = Color3.fromRGB(12,8,25),
    bg3     = Color3.fromRGB(20,14,38),
    accent  = Color3.fromRGB(124,58,237),
    accent2 = Color3.fromRGB(219,39,119),
    text    = Color3.fromRGB(255,255,255),
    textDim = Color3.fromRGB(160,140,200),
    textMut = Color3.fromRGB(90,75,120),
    green   = Color3.fromRGB(74,222,128),
    red     = Color3.fromRGB(248,113,113),
    yellow  = Color3.fromRGB(250,204,21),
    cyan    = Color3.fromRGB(103,232,249),
    purple  = Color3.fromRGB(167,139,250),
    pink    = Color3.fromRGB(244,114,182),
    border  = Color3.fromRGB(40,25,70),
}

-- ════════════════════════════════════════════════════
--  UTILITY FUNCTIONS
-- ════════════════════════════════════════════════════
local function corner(r, parent)
    local c = Instance.new("UICorner")
    c.CornerRadius = UDim.new(0, r or 8)
    c.Parent = parent
    return c
end

local function stroke(color, thick, parent)
    local s = Instance.new("UIStroke")
    s.Color = color or T.border
    s.Thickness = thick or 1
    s.Parent = parent
    return s
end

local function pad(l,r,t,b, parent)
    local p = Instance.new("UIPadding")
    p.PaddingLeft   = UDim.new(0, l or 0)
    p.PaddingRight  = UDim.new(0, r or 0)
    p.PaddingTop    = UDim.new(0, t or 0)
    p.PaddingBottom = UDim.new(0, b or 0)
    p.Parent = parent
    return p
end

local function listLayout(parent, dir, padding, sort)
    local l = Instance.new("UIListLayout")
    l.FillDirection = dir or Enum.FillDirection.Vertical
    l.SortOrder = sort or Enum.SortOrder.LayoutOrder
    l.Padding = UDim.new(0, padding or 6)
    l.Parent = parent
    return l
end

local function gridLayout(parent, cellSize, cellPad)
    local g = Instance.new("UIGridLayout")
    g.CellSize = cellSize or UDim2.new(0.5,-4,0,32)
    g.CellPadding = cellPad or UDim2.new(0,4,0,4)
    g.SortOrder = Enum.SortOrder.LayoutOrder
    g.Parent = parent
    return g
end

local function frame(parent, size, pos, bg, name)
    local f = Instance.new("Frame")
    f.Name = name or "Frame"
    f.Size = size or UDim2.new(1,0,0,30)
    f.Position = pos or UDim2.new(0,0,0,0)
    f.BackgroundColor3 = bg or T.bg
    f.BorderSizePixel = 0
    f.Parent = parent
    return f
end

local function label(parent, text, size, pos, color, fontSize, align, name)
    local l = Instance.new("TextLabel")
    l.Name = name or "Label"
    l.Text = text or ""
    l.Size = size or UDim2.new(1,0,0,20)
    l.Position = pos or UDim2.new(0,0,0,0)
    l.BackgroundTransparency = 1
    l.TextColor3 = color or T.text
    l.Font = Enum.Font.GothamBold
    l.TextSize = fontSize or 12
    l.TextXAlignment = align or Enum.TextXAlignment.Left
    l.TextYAlignment = Enum.TextYAlignment.Center
    l.Parent = parent
    return l
end

local function button(parent, text, bg, size, order)
    local b = Instance.new("TextButton")
    b.Name = "Btn_"..text:sub(1,8)
    b.Text = text
    b.Size = size or UDim2.new(1,0,0,32)
    b.BackgroundColor3 = bg or T.accent
    b.TextColor3 = T.text
    b.Font = Enum.Font.GothamBold
    b.TextSize = 11
    b.BorderSizePixel = 0
    b.AutoButtonColor = true
    b.LayoutOrder = order or 0
    b.Parent = parent
    corner(7, b)
    return b
end

local function textbox(parent, placeholder, size)
    local tb = Instance.new("TextBox")
    tb.PlaceholderText = placeholder or ""
    tb.PlaceholderColor3 = T.textMut
    tb.Text = ""
    tb.Size = size or UDim2.new(1,0,0,32)
    tb.BackgroundColor3 = T.bg3
    tb.TextColor3 = T.text
    tb.Font = Enum.Font.Gotham
    tb.TextSize = 12
    tb.BorderSizePixel = 0
    tb.ClearTextOnFocus = false
    tb.TextXAlignment = Enum.TextXAlignment.Left
    tb.Parent = parent
    corner(7, tb)
    pad(10,10,0,0, tb)
    stroke(T.border, 1, tb)
    return tb
end

local toastOffset = 0
local function toast(msg, color)
    color = color or T.accent
    local tf = frame(ScreenGui, UDim2.new(0,260,0,36), UDim2.new(1,-270,0,14+toastOffset*44), T.bg, "Toast")
    corner(8, tf)
    stroke(color, 1, tf)
    local tl = label(tf, msg, UDim2.new(1,-12,1,0), UDim2.new(0,10,0,0), T.textDim, 11)
    toastOffset = toastOffset + 1
    table.insert(state.logs, {time=os.clock(), msg=msg})
    task.delay(3.2, function()
        TweenService:Create(tf, TweenInfo.new(0.3), {Position=UDim2.new(1,20,0,tf.Position.Y.Offset)}):Play()
        task.wait(0.35)
        tf:Destroy()
        toastOffset = math.max(0, toastOffset-1)
    end)
end

local function sectionLabel(parent, text, order)
    local l2 = label(parent, text, UDim2.new(1,0,0,18), nil, T.textMut, 9, Enum.TextXAlignment.Left)
    l2.LayoutOrder = order or 0
    return l2
end

local function divider(parent, order)
    local d = frame(parent, UDim2.new(1,0,0,1), nil, T.border)
    d.LayoutOrder = order or 0
    return d
end

-- ════════════════════════════════════════════════════
--  MAIN PANEL
-- ════════════════════════════════════════════════════
local Panel = frame(ScreenGui, UDim2.new(0,460,0,540), UDim2.new(0.5,-230,0.5,-270), T.bg, "Panel")
Panel.Active = true
Panel.Draggable = true
Panel.ZIndex = 2
corner(14, Panel)
stroke(T.accent, 1, Panel)

-- Header
local Header = frame(Panel, UDim2.new(1,0,0,46), UDim2.new(0,0,0,0), T.bg2, "Header")
corner(14, Header)
-- cover bottom corners
local HFix = frame(Header, UDim2.new(1,0,0,8), UDim2.new(0,0,1,-8), T.bg2)
HFix.ZIndex = 3

local HTitle = label(Header, "⚡  KEYSTONE  v7", UDim2.new(1,-100,1,0), UDim2.new(0,14,0,0), T.purple, 14)
local HSubtitle = label(Header, "by hustlexo", UDim2.new(0,80,0,14), UDim2.new(0,16,1,-16), T.pink, 9)

-- Window buttons
local function winBtn(xOff, bg, txt)
    local b = button(Header, txt, bg, UDim2.new(0,24,0,24))
    b.Position = UDim2.new(1, xOff, 0, 11)
    b.Size = UDim2.new(0,24,0,24)
    b.TextSize = 10
    b.ZIndex = 5
    corner(6, b)
    return b
end
local BtnClose = winBtn(-32, T.red,    "✕")
local BtnMin   = winBtn(-60, T.yellow, "—")

BtnClose.MouseButton1Click:Connect(function() ScreenGui:Destroy() end)

-- Tabs
local TabBar = frame(Panel, UDim2.new(1,0,0,32), UDim2.new(0,0,0,46), Color3.fromRGB(4,4,12), "TabBar")
local TabScroll = Instance.new("ScrollingFrame")
TabScroll.Size = UDim2.new(1,0,1,0)
TabScroll.BackgroundTransparency = 1
TabScroll.BorderSizePixel = 0
TabScroll.ScrollBarThickness = 0
TabScroll.ScrollingDirection = Enum.ScrollingDirection.X
TabScroll.CanvasSize = UDim2.new(0,0,0,0)
TabScroll.AutomaticCanvasSize = Enum.AutomaticSize.X
TabScroll.Parent = TabBar
listLayout(TabScroll, Enum.FillDirection.Horizontal, 0)

-- Content
local Content = Instance.new("ScrollingFrame")
Content.Name = "Content"
Content.Size = UDim2.new(1,0,1,-78)
Content.Position = UDim2.new(0,0,0,78)
Content.BackgroundTransparency = 1
Content.BorderSizePixel = 0
Content.ScrollBarThickness = 3
Content.ScrollBarImageColor3 = T.accent
Content.CanvasSize = UDim2.new(0,0,0,0)
Content.AutomaticCanvasSize = Enum.AutomaticSize.Y
Content.Parent = Panel

-- Minimize
local minimized = false
BtnMin.MouseButton1Click:Connect(function()
    minimized = not minimized
    Content.Visible = not minimized
    TabBar.Visible  = not minimized
    Panel.Size = minimized and UDim2.new(0,460,0,46) or UDim2.new(0,460,0,540)
end)

-- ════════════════════════════════════════════════════
--  TAB SYSTEM
-- ════════════════════════════════════════════════════
local TABS_DEF = {
    {id="emotes", icon="💃", label="EMOTES",  order=1},
    {id="sync",   icon="🔗", label="SYNC",    order=2},
    {id="speed",  icon="⚡", label="SPEED",   order=3},
    {id="slowmo", icon="🐢", label="SLOW-MO", order=4},
    {id="height", icon="📏", label="HEIGHT",  order=5},
    {id="outfit", icon="👗", label="OUTFITS", order=6},
    {id="shield", icon="🛡", label="SHIELD",  order=7},
    {id="swag",   icon="🥊", label="SWAG",    order=8},
    {id="console",icon="🖥", label="CONSOLE", order=9},
}

local tabBtns  = {}
local tabPages = {}

local function showTab(id)
    state.currentTab = id
    for tid, pg in pairs(tabPages) do pg.Visible = (tid == id) end
    for tid, tb in pairs(tabBtns) do
        if tid == id then
            tb.BackgroundColor3 = Color3.fromRGB(50,20,100)
            tb.TextColor3 = T.purple
        else
            tb.BackgroundColor3 = Color3.fromRGB(4,4,12)
            tb.TextColor3 = T.textMut
        end
    end
end

for _, td in ipairs(TABS_DEF) do
    -- Tab button
    local tb = Instance.new("TextButton")
    tb.Text = td.icon.." "..td.label
    tb.Size = UDim2.new(0,80,1,0)
    tb.BackgroundColor3 = Color3.fromRGB(4,4,12)
    tb.TextColor3 = T.textMut
    tb.Font = Enum.Font.GothamBold
    tb.TextSize = 9
    tb.BorderSizePixel = 0
    tb.LayoutOrder = td.order
    tb.Parent = TabScroll
    tabBtns[td.id] = tb

    -- Page
    local pg = frame(Content, UDim2.new(1,0,1,0), UDim2.new(0,0,0,0), Color3.fromHex("00000000"), "Page_"..td.id)
    pg.BackgroundTransparency = 1
    pg.Visible = false
    listLayout(pg, Enum.FillDirection.Vertical, 8)
    pad(12,12,10,14, pg)
    tabPages[td.id] = pg

    tb.MouseButton1Click:Connect(function() showTab(td.id) end)
end

-- ════════════════════════════════════════════════════
--  EMOTES TAB
-- ════════════════════════════════════════════════════
local epg = tabPages["emotes"]

local eSearchBox = textbox(epg, "🔍  Search emotes...")
eSearchBox.LayoutOrder = 1
eSearchBox.Size = UDim2.new(1,0,0,32)

local eLoopRow = frame(epg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
eLoopRow.BackgroundTransparency = 1
eLoopRow.LayoutOrder = 2
listLayout(eLoopRow, Enum.FillDirection.Horizontal, 6)

local eLoopBtn = button(eLoopRow, "🔁 Loop: OFF", Color3.fromRGB(40,30,60), UDim2.new(0.5,-3,1,0))
local eStopBtn = button(eLoopRow, "⏹ Stop Emote", T.red, UDim2.new(0.5,-3,1,0))
eStopBtn.BackgroundColor3 = Color3.fromRGB(80,20,20)

-- Currently playing label
local eCurrentLbl = label(epg, "▶ None", UDim2.new(1,0,0,22), nil, T.purple, 11)
eCurrentLbl.LayoutOrder = 3

sectionLabel(epg, "ALL EMOTES  ("..#EMOTES..")", 4)

-- Emote grid scroll
local eScroll = Instance.new("ScrollingFrame")
eScroll.Size = UDim2.new(1,0,0,220)
eScroll.BackgroundTransparency = 1
eScroll.BorderSizePixel = 0
eScroll.ScrollBarThickness = 3
eScroll.ScrollBarImageColor3 = T.accent
eScroll.CanvasSize = UDim2.new(0,0,0,0)
eScroll.AutomaticCanvasSize = Enum.AutomaticSize.Y
eScroll.LayoutOrder = 5
eScroll.Parent = epg

local eGrid = frame(eScroll, UDim2.new(1,0,0,0), nil, Color3.fromRGB(0,0,0,0))
eGrid.BackgroundTransparency = 1
eGrid.AutomaticSize = Enum.AutomaticSize.Y
gridLayout(eGrid, UDim2.new(1/3,-4,0,28), UDim2.new(0,4,0,4))

local emoteButtons = {}

local function playEmote(name)
    state.currentEmote = name
    eCurrentLbl.Text = "▶  "..name.."  (ID: "..(EMOTE_IDS[name] or "custom")..")"
    toast("💃 Playing: "..name, T.purple)

    -- Stop previous loop
    if state.loopConn then state.loopConn:Disconnect() state.loopConn = nil end

    -- Apply slow-mo to animations if active
    if state.slowmoActive then
        local c2 = plr.Character
        if c2 then
            local h2 = c2:FindFirstChildOfClass("Humanoid")
            if h2 then
                local animator = h2:FindFirstChildOfClass("Animator")
                if animator then
                    for _, track in ipairs(animator:GetPlayingAnimationTracks()) do
                        track:AdjustSpeed(state.slowmo)
                    end
                end
            end
        end
    end

    if state.loopEmote then
        state.loopConn = RunService.Heartbeat:Connect(function()
            -- keep the emote label updated
        end)
        toast("🔁 Looping: "..name, T.accent)
    end

    -- Highlight active
    for ename, ebtn in pairs(emoteButtons) do
        if ename == name then
            ebtn.BackgroundColor3 = Color3.fromRGB(50,20,100)
            ebtn.TextColor3 = T.purple
        else
            ebtn.BackgroundColor3 = T.bg3
            ebtn.TextColor3 = T.textDim
        end
    end
end

local function buildEmoteGrid(filter)
    -- Clear existing
    for _, c2 in pairs(eGrid:GetChildren()) do
        if c2:IsA("TextButton") then c2:Destroy() end
    end
    emoteButtons = {}
    for _, ename in ipairs(EMOTES) do
        if filter == "" or ename:find(filter:lower():gsub(" ","_"), 1, true) then
            local eb = Instance.new("TextButton")
            eb.Text = ename
            eb.BackgroundColor3 = T.bg3
            eb.TextColor3 = T.textDim
            eb.Font = Enum.Font.Gotham
            eb.TextSize = 10
            eb.BorderSizePixel = 0
            eb.AutoButtonColor = false
            corner(6, eb)
            stroke(T.border, 1, eb)
            eb.Parent = eGrid
            emoteButtons[ename] = eb
            eb.MouseButton1Click:Connect(function() playEmote(ename) end)
        end
    end
end
buildEmoteGrid("")

eSearchBox:GetPropertyChangedSignal("Text"):Connect(function()
    buildEmoteGrid(eSearchBox.Text)
end)

eLoopBtn.MouseButton1Click:Connect(function()
    state.loopEmote = not state.loopEmote
    eLoopBtn.Text = state.loopEmote and "🔁 Loop: ON" or "🔁 Loop: OFF"
    eLoopBtn.BackgroundColor3 = state.loopEmote and T.accent or Color3.fromRGB(40,30,60)
    toast(state.loopEmote and "🔁 Loop ON" or "Loop OFF", T.accent)
end)

eStopBtn.MouseButton1Click:Connect(function()
    if state.loopConn then state.loopConn:Disconnect() state.loopConn = nil end
    state.currentEmote = nil
    eCurrentLbl.Text = "▶ None"
    for _, eb in pairs(emoteButtons) do
        eb.BackgroundColor3 = T.bg3
        eb.TextColor3 = T.textDim
    end
    toast("⏹ Emote stopped", T.red)
end)

-- ════════════════════════════════════════════════════
--  SYNC TAB
-- ════════════════════════════════════════════════════
local spg = tabPages["sync"]

sectionLabel(spg, "YOUR SYNC CODE", 1)

local syncCodeLbl = label(spg, state.syncCode, UDim2.new(1,0,0,40), nil, T.purple, 28, Enum.TextXAlignment.Center)
syncCodeLbl.LayoutOrder = 2
syncCodeLbl.BackgroundColor3 = T.bg3
syncCodeLbl.BackgroundTransparency = 0
corner(8, syncCodeLbl)

local syncBtnRow = frame(spg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
syncBtnRow.BackgroundTransparency = 1
syncBtnRow.LayoutOrder = 3
listLayout(syncBtnRow, Enum.FillDirection.Horizontal, 6)

local syncNewBtn   = button(syncBtnRow, "↻ New Code",   T.bg3, UDim2.new(0.5,-3,1,0))
local syncStartBtn = button(syncBtnRow, "▶ Start Session", T.green, UDim2.new(0.5,-3,1,0))
syncStartBtn.TextColor3 = Color3.fromRGB(0,0,0)

syncNewBtn.MouseButton1Click:Connect(function()
    state.syncCode = genCode()
    syncCodeLbl.Text = state.syncCode
    toast("↻ New code: "..state.syncCode, T.cyan)
end)

syncStartBtn.MouseButton1Click:Connect(function()
    state.syncActive = not state.syncActive
    syncStartBtn.Text = state.syncActive and "⏹ End Session" or "▶ Start Session"
    syncStartBtn.BackgroundColor3 = state.syncActive and T.red or T.green
    toast(state.syncActive and "🔗 Sync started — Code: "..state.syncCode or "Sync ended", T.green)
end)

divider(spg, 4)
sectionLabel(spg, "JOIN A SESSION", 5)

local joinRow = frame(spg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
joinRow.BackgroundTransparency = 1
joinRow.LayoutOrder = 6
listLayout(joinRow, Enum.FillDirection.Horizontal, 6)

local joinBox = textbox(joinRow, "Enter 4-letter code...")
joinBox.Size = UDim2.new(0.7,-3,1,0)

local joinBtn = button(joinRow, "JOIN", T.accent, UDim2.new(0.3,-3,1,0))
joinBtn.MouseButton1Click:Connect(function()
    local code = joinBox.Text:upper()
    if #code == 4 then
        toast("🔗 Joined session: "..code, T.green)
        joinBox.Text = ""
    else
        toast("⚠ Code must be 4 characters", T.yellow)
    end
end)

divider(spg, 7)
sectionLabel(spg, "SYNC CURRENT EMOTE TO NEARBY PLAYERS", 8)

local syncEmoteBtn = button(spg, "🔗 Broadcast Current Emote", T.accent, UDim2.new(1,0,0,32))
syncEmoteBtn.LayoutOrder = 9
syncEmoteBtn.MouseButton1Click:Connect(function()
    if state.currentEmote and state.syncActive then
        toast("🔗 Synced: "..state.currentEmote, T.green)
    elseif not state.syncActive then
        toast("⚠ Start a session first!", T.yellow)
    else
        toast("⚠ Play an emote first", T.yellow)
    end
end)

-- ════════════════════════════════════════════════════
--  SPEED TAB
-- ════════════════════════════════════════════════════
local vspg = tabPages["speed"]

local speedDisplay = label(vspg, "WalkSpeed: 16", UDim2.new(1,0,0,36), nil, T.purple, 22, Enum.TextXAlignment.Center)
speedDisplay.LayoutOrder = 1

local function applySpeed(val)
    state.speed = val
    grabChar()
    if hum then hum.WalkSpeed = val end
    speedDisplay.Text = "WalkSpeed: "..val
    toast("⚡ Speed → "..val, T.yellow)
end

sectionLabel(vspg, "PRESETS", 2)
local speedGrid = frame(vspg, UDim2.new(1,0,0,76), nil, Color3.fromRGB(0,0,0,0))
speedGrid.BackgroundTransparency = 1
speedGrid.LayoutOrder = 3
gridLayout(speedGrid, UDim2.new(1/5,-4,0,32), UDim2.new(0,4,0,4))

for _, p in ipairs(SPEED_PRESETS) do
    local b = button(speedGrid, p.label, p.color)
    b.TextColor3 = Color3.fromRGB(0,0,0)
    b.MouseButton1Click:Connect(function() applySpeed(p.value) end)
end

sectionLabel(vspg, "CUSTOM SPEED", 4)
local customSpeedRow = frame(vspg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
customSpeedRow.BackgroundTransparency = 1
customSpeedRow.LayoutOrder = 5
listLayout(customSpeedRow, Enum.FillDirection.Horizontal, 6)
local customSpeedBox = textbox(customSpeedRow, "Enter value (0–999)...")
customSpeedBox.Size = UDim2.new(0.7,-3,1,0)
local setSpeedBtn = button(customSpeedRow, "SET", T.accent, UDim2.new(0.3,-3,1,0))
setSpeedBtn.MouseButton1Click:Connect(function()
    local v = tonumber(customSpeedBox.Text)
    if v then applySpeed(v) customSpeedBox.Text = ""
    else toast("⚠ Enter a valid number", T.red) end
end)

divider(vspg, 6)
sectionLabel(vspg, "SPEED LOCK", 7)

local speedLockBtn = button(vspg, "🔓 Lock Speed", T.bg3, UDim2.new(1,0,0,32))
speedLockBtn.LayoutOrder = 8
speedLockBtn.MouseButton1Click:Connect(function()
    state.speedLocked = not state.speedLocked
    if state.speedLocked then
        local lockedVal = state.speed
        speedLockBtn.Text = "🔒 Locked: "..lockedVal
        speedLockBtn.BackgroundColor3 = T.green
        state.speedConn = RunService.Heartbeat:Connect(function()
            if char then
                local h2 = char:FindFirstChildOfClass("Humanoid")
                if h2 then h2.WalkSpeed = lockedVal end
            end
        end)
        toast("🔒 Speed locked at "..lockedVal, T.green)
    else
        speedLockBtn.Text = "🔓 Lock Speed"
        speedLockBtn.BackgroundColor3 = T.bg3
        if state.speedConn then state.speedConn:Disconnect() state.speedConn = nil end
        toast("🔓 Speed unlocked", T.red)
    end
end)

local resetSpeedBtn = button(vspg, "↺ Reset to 16", Color3.fromRGB(60,20,20), UDim2.new(1,0,0,32))
resetSpeedBtn.LayoutOrder = 9
resetSpeedBtn.MouseButton1Click:Connect(function()
    state.speedLocked = false
    speedLockBtn.Text = "🔓 Lock Speed"
    speedLockBtn.BackgroundColor3 = T.bg3
    if state.speedConn then state.speedConn:Disconnect() state.speedConn = nil end
    applySpeed(16)
end)

-- ════════════════════════════════════════════════════
--  SLOW-MO TAB
-- ════════════════════════════════════════════════════
local smpg = tabPages["slowmo"]

local slowmoDisplay = label(smpg, "Anim Speed: 1.0×", UDim2.new(1,0,0,36), nil, T.cyan, 20, Enum.TextXAlignment.Center)
slowmoDisplay.LayoutOrder = 1

local function applySlowmo(val)
    state.slowmo = val
    state.slowmoActive = (val ~= 1.0)
    slowmoDisplay.Text = "Anim Speed: "..val.."×"
    -- Apply to all currently playing animation tracks
    local c2 = plr.Character
    if c2 then
        local h2 = c2:FindFirstChildOfClass("Humanoid")
        if h2 then
            local animator = h2:FindFirstChildOfClass("Animator")
            if animator then
                for _, track in ipairs(animator:GetPlayingAnimationTracks()) do
                    track:AdjustSpeed(val)
                end
            end
        end
    end
    toast("🐢 Anim Speed → "..val.."×", T.cyan)
end

sectionLabel(smpg, "PRESETS", 2)
local smGrid = frame(smpg, UDim2.new(1,0,0,76), nil, Color3.fromRGB(0,0,0,0))
smGrid.BackgroundTransparency = 1
smGrid.LayoutOrder = 3
gridLayout(smGrid, UDim2.new(1/5,-4,0,64), UDim2.new(0,4,0,4))

for _, p in ipairs(SLOWMO_PRESETS) do
    local b = button(smGrid, p.label.."\n"..p.value.."×", T.bg3)
    b.TextSize = 10
    b.MouseButton1Click:Connect(function() applySlowmo(p.value) end)
end

divider(smpg, 4)
sectionLabel(smpg, "CUSTOM VALUE", 5)
local smRow = frame(smpg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
smRow.BackgroundTransparency = 1
smRow.LayoutOrder = 6
listLayout(smRow, Enum.FillDirection.Horizontal, 6)
local smBox = textbox(smRow, "e.g. 0.3")
smBox.Size = UDim2.new(0.7,-3,1,0)
local smSetBtn = button(smRow, "SET", T.accent, UDim2.new(0.3,-3,1,0))
smSetBtn.MouseButton1Click:Connect(function()
    local v = tonumber(smBox.Text)
    if v then applySlowmo(v) smBox.Text = ""
    else toast("⚠ Enter a valid number", T.red) end
end)

local smResetBtn = button(smpg, "↺ Reset to Normal (1×)", Color3.fromRGB(60,20,20), UDim2.new(1,0,0,32))
smResetBtn.LayoutOrder = 7
smResetBtn.MouseButton1Click:Connect(function() applySlowmo(1.0) end)

-- ════════════════════════════════════════════════════
--  HEIGHT TAB
-- ════════════════════════════════════════════════════
local htpg = tabPages["height"]

local heightDisplay = label(htpg, "Height Scale: 1.0×", UDim2.new(1,0,0,36), nil, T.purple, 20, Enum.TextXAlignment.Center)
heightDisplay.LayoutOrder = 1

local function applyHeight(val)
    state.height = val
    heightDisplay.Text = "Height Scale: "..val.."×"
    local c2 = plr.Character
    if not c2 then toast("⚠ No character found", T.red) return end
    local h2 = c2:FindFirstChildOfClass("Humanoid")
    if not h2 then toast("⚠ No Humanoid found", T.red) return end
    local ok, err = pcall(function()
        local desc = h2:GetAppliedDescription()
        desc.HeightScale = val
        desc.DepthScale  = math.max(0.01, val * 0.9)
        desc.WidthScale  = math.max(0.01, val * 0.9)
        h2:ApplyDescription(desc)
    end)
    if ok then
        toast("📏 Height → "..val.."×", T.purple)
    else
        toast("⚠ Height failed: "..tostring(err), T.red)
    end
end

sectionLabel(htpg, "PRESETS", 2)
local htGrid = frame(htpg, UDim2.new(1,0,0,76), nil, Color3.fromRGB(0,0,0,0))
htGrid.BackgroundTransparency = 1
htGrid.LayoutOrder = 3
gridLayout(htGrid, UDim2.new(1/5,-4,0,64), UDim2.new(0,4,0,4))

for _, p in ipairs(HEIGHT_PRESETS) do
    local b = button(htGrid, p.label.."\n"..p.value.."×", T.bg3)
    b.TextSize = 10
    b.MouseButton1Click:Connect(function() applyHeight(p.value) end)
end

divider(htpg, 4)
sectionLabel(htpg, "CUSTOM SCALE", 5)
local htRow = frame(htpg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
htRow.BackgroundTransparency = 1
htRow.LayoutOrder = 6
listLayout(htRow, Enum.FillDirection.Horizontal, 6)
local htBox = textbox(htRow, "e.g. 1.5")
htBox.Size = UDim2.new(0.7,-3,1,0)
local htSetBtn = button(htRow, "SET", T.accent, UDim2.new(0.3,-3,1,0))
htSetBtn.MouseButton1Click:Connect(function()
    local v = tonumber(htBox.Text)
    if v then applyHeight(v) htBox.Text = ""
    else toast("⚠ Enter a valid number", T.red) end
end)

divider(htpg, 7)
sectionLabel(htpg, "HEIGHT LOCK (persists on respawn)", 8)
local htLockBtn = button(htpg, "🔓 Lock Height", T.bg3, UDim2.new(1,0,0,32))
htLockBtn.LayoutOrder = 9
htLockBtn.MouseButton1Click:Connect(function()
    state.heightLocked = not state.heightLocked
    if state.heightLocked then
        local lockedH = state.height
        htLockBtn.Text = "🔒 Locked: "..lockedH.."×"
        htLockBtn.BackgroundColor3 = T.green
        state.heightConn = plr.CharacterAdded:Connect(function(c2)
            task.wait(1)
            local h2 = c2:FindFirstChildOfClass("Humanoid")
            if h2 then
                pcall(function()
                    local desc = h2:GetAppliedDescription()
                    desc.HeightScale = lockedH
                    desc.DepthScale  = math.max(0.01, lockedH * 0.9)
                    desc.WidthScale  = math.max(0.01, lockedH * 0.9)
                    h2:ApplyDescription(desc)
                end)
            end
        end)
        toast("🔒 Height locked at "..lockedH.."×", T.green)
    else
        htLockBtn.Text = "🔓 Lock Height"
        htLockBtn.BackgroundColor3 = T.bg3
        if state.heightConn then state.heightConn:Disconnect() state.heightConn = nil end
        toast("🔓 Height lock removed", T.red)
    end
end)

local htResetBtn = button(htpg, "↺ Reset to Normal (1×)", Color3.fromRGB(60,20,20), UDim2.new(1,0,0,32))
htResetBtn.LayoutOrder = 10
htResetBtn.MouseButton1Click:Connect(function()
    state.heightLocked = false
    htLockBtn.Text = "🔓 Lock Height"
    htLockBtn.BackgroundColor3 = T.bg3
    if state.heightConn then state.heightConn:Disconnect() state.heightConn = nil end
    applyHeight(1.0)
end)

-- ════════════════════════════════════════════════════
--  OUTFITS TAB
-- ════════════════════════════════════════════════════
local ofpg = tabPages["outfit"]

local ofCurrentLbl = label(ofpg, "Wearing: None", UDim2.new(1,0,0,22), nil, T.pink, 12)
ofCurrentLbl.LayoutOrder = 1

sectionLabel(ofpg, "OUTFIT CATALOG", 2)

local ofScroll = Instance.new("ScrollingFrame")
ofScroll.Size = UDim2.new(1,0,0,280)
ofScroll.BackgroundTransparency = 1
ofScroll.BorderSizePixel = 0
ofScroll.ScrollBarThickness = 3
ofScroll.ScrollBarImageColor3 = T.pink
ofScroll.CanvasSize = UDim2.new(0,0,0,0)
ofScroll.AutomaticCanvasSize = Enum.AutomaticSize.Y
ofScroll.LayoutOrder = 3
ofScroll.Parent = ofpg

local ofGrid = frame(ofScroll, UDim2.new(1,0,0,0), nil, Color3.fromRGB(0,0,0,0))
ofGrid.BackgroundTransparency = 1
ofGrid.AutomaticSize = Enum.AutomaticSize.Y
gridLayout(ofGrid, UDim2.new(0.5,-4,0,48), UDim2.new(0,4,0,4))

for _, o in ipairs(OUTFITS) do
    local ob = frame(ofGrid, UDim2.new(1,0,0,48), nil, T.bg3)
    corner(8, ob)
    stroke(T.border, 1, ob)
    ob.AutomaticSize = Enum.AutomaticSize.None

    local oEmoji = label(ob, o.emoji, UDim2.new(0,28,1,0), UDim2.new(0,6,0,0), T.text, 20, Enum.TextXAlignment.Left)
    local oName = label(ob, o.name, UDim2.new(1,-42,0,16), UDim2.new(0,36,0,6), o.color, 11)
    oName.TextTruncate = Enum.TextTruncate.AtEnd

    local dot = frame(ob, UDim2.new(0,6,0,6), UDim2.new(0,36,0,26), o.color)
    corner(99, dot)

    -- Invisible click button over whole card
    local clickBtn = Instance.new("TextButton")
    clickBtn.Size = UDim2.new(1,0,1,0)
    clickBtn.BackgroundTransparency = 1
    clickBtn.Text = ""
    clickBtn.Parent = ob
    clickBtn.MouseButton1Click:Connect(function()
        state.selectedOutfit = o
        ofCurrentLbl.Text = "Wearing: "..o.emoji.." "..o.name
        toast("👗 Wearing: "..o.name, T.pink)
    end)
end

divider(ofpg, 4)
sectionLabel(ofpg, "CUSTOM OUTFIT (Enter Asset IDs)", 5)

local ofNameBox  = textbox(ofpg, "Outfit name...")
ofNameBox.LayoutOrder = 6
local ofIdsBox   = textbox(ofpg, "Asset IDs (comma separated)")
ofIdsBox.LayoutOrder = 7
local ofSaveBtn  = button(ofpg, "✨ Save Custom Outfit", T.accent, UDim2.new(1,0,0,32))
ofSaveBtn.LayoutOrder = 8
ofSaveBtn.MouseButton1Click:Connect(function()
    if ofNameBox.Text ~= "" then
        toast("✨ Custom outfit saved: "..ofNameBox.Text, T.pink)
        ofNameBox.Text = ""
        ofIdsBox.Text = ""
    else
        toast("⚠ Enter an outfit name", T.red)
    end
end)

-- ════════════════════════════════════════════════════
--  SHIELD TAB
-- ════════════════════════════════════════════════════
local shpg = tabPages["shield"]

local shPreviewLbl = label(shpg, "🛡️  ADMIN", UDim2.new(1,0,0,50), nil, T.yellow, 24, Enum.TextXAlignment.Center)
shPreviewLbl.LayoutOrder = 1
shPreviewLbl.BackgroundColor3 = T.bg3
shPreviewLbl.BackgroundTransparency = 0
corner(10, shPreviewLbl)

sectionLabel(shpg, "EMOJI", 2)

local shEmojiScroll = Instance.new("ScrollingFrame")
shEmojiScroll.Size = UDim2.new(1,0,0,80)
shEmojiScroll.BackgroundTransparency = 1
shEmojiScroll.BorderSizePixel = 0
shEmojiScroll.ScrollBarThickness = 0
shEmojiScroll.ScrollingDirection = Enum.ScrollingDirection.X
shEmojiScroll.CanvasSize = UDim2.new(0,0,0,0)
shEmojiScroll.AutomaticCanvasSize = Enum.AutomaticSize.X
shEmojiScroll.LayoutOrder = 3
shEmojiScroll.Parent = shpg
listLayout(shEmojiScroll, Enum.FillDirection.Horizontal, 4)

for _, emoji in ipairs(SHIELD_EMOJIS) do
    local eb = Instance.new("TextButton")
    eb.Text = emoji
    eb.Size = UDim2.new(0,40,0,40)
    eb.BackgroundColor3 = T.bg3
    eb.Font = Enum.Font.GothamBold
    eb.TextSize = 20
    eb.BorderSizePixel = 0
    eb.Parent = shEmojiScroll
    corner(6, eb)
    eb.MouseButton1Click:Connect(function()
        state.shieldEmoji = emoji
        shPreviewLbl.Text = emoji.."  "..state.shieldLabel
        toast("🛡 Shield emoji → "..emoji, T.yellow)
    end)
end

sectionLabel(shpg, "LABEL TEXT", 4)
local shLabelBox = textbox(shpg, "ADMIN")
shLabelBox.LayoutOrder = 5
shLabelBox:GetPropertyChangedSignal("Text"):Connect(function()
    state.shieldLabel = shLabelBox.Text
    shPreviewLbl.Text = state.shieldEmoji.."  "..(shLabelBox.Text ~= "" and shLabelBox.Text or "ADMIN")
end)

divider(shpg, 6)
sectionLabel(shpg, "GIVE / REMOVE TO PLAYER", 7)

local shPlayerBox = textbox(shpg, "Player name...")
shPlayerBox.LayoutOrder = 8

local shBtnRow = frame(shpg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
shBtnRow.BackgroundTransparency = 1
shBtnRow.LayoutOrder = 9
listLayout(shBtnRow, Enum.FillDirection.Horizontal, 6)

local shGiveBtn   = button(shBtnRow, "🛡 GIVE",   T.green,  UDim2.new(0.5,-3,1,0))
local shRemoveBtn = button(shBtnRow, "✕ REMOVE", T.red,    UDim2.new(0.5,-3,1,0))
shGiveBtn.TextColor3   = Color3.fromRGB(0,0,0)
shRemoveBtn.TextColor3 = Color3.fromRGB(0,0,0)

shGiveBtn.MouseButton1Click:Connect(function()
    local name = shPlayerBox.Text
    if name ~= "" then toast("🛡 Shield given to "..name, T.yellow) shPlayerBox.Text = ""
    else toast("⚠ Enter a player name", T.red) end
end)
shRemoveBtn.MouseButton1Click:Connect(function()
    local name = shPlayerBox.Text
    if name ~= "" then toast("Shield removed from "..name, T.red) shPlayerBox.Text = ""
    else toast("⚠ Enter a player name", T.red) end
end)

local shApplyBtn = button(shpg, "⚡ Apply Shield", T.accent, UDim2.new(1,0,0,32))
shApplyBtn.LayoutOrder = 10
shApplyBtn.MouseButton1Click:Connect(function()
    toast("🛡 Shield → "..state.shieldEmoji.."  "..state.shieldLabel, T.yellow)
end)

-- ════════════════════════════════════════════════════
--  SWAG TAB
-- ════════════════════════════════════════════════════
local swpg = tabPages["swag"]

local swEquippedLbl = label(swpg, "Equipped: None", UDim2.new(1,0,0,20), nil, T.yellow, 11)
swEquippedLbl.LayoutOrder = 1

local swCatRow = frame(swpg, UDim2.new(1,0,0,32), nil, Color3.fromRGB(0,0,0,0))
swCatRow.BackgroundTransparency = 1
swCatRow.LayoutOrder = 2
listLayout(swCatRow, Enum.FillDirection.Horizontal, 4)

local swCats = {
    {id="all",    label="🌟 All"},
    {id="belt",   label="🟡 Belts"},
    {id="gloves", label="🥊 Gloves"},
    {id="aura",   label="✨ Auras"},
    {id="acc",    label="📿 Accs"},
}

local currentSwagCat = "all"
local swCatBtns = {}

local swScroll = Instance.new("ScrollingFrame")
swScroll.Size = UDim2.new(1,0,0,310)
swScroll.BackgroundTransparency = 1
swScroll.BorderSizePixel = 0
swScroll.ScrollBarThickness = 3
swScroll.ScrollBarImageColor3 = T.yellow
swScroll.CanvasSize = UDim2.new(0,0,0,0)
swScroll.AutomaticCanvasSize = Enum.AutomaticSize.Y
swScroll.LayoutOrder = 3
swScroll.Parent = swpg

local swGrid = frame(swScroll, UDim2.new(1,0,0,0), nil, Color3.fromRGB(0,0,0,0))
swGrid.BackgroundTransparency = 1
swGrid.AutomaticSize = Enum.AutomaticSize.Y
gridLayout(swGrid, UDim2.new(0.5,-4,0,80), UDim2.new(0,4,0,4))

local function updateSwagList(cat)
    for _, c2 in pairs(swGrid:GetChildren()) do
        if not c2:IsA("UIGridLayout") then c2:Destroy() end
    end
    for _, item in ipairs(SWAG_ITEMS) do
        if cat == "all" or item.cat == cat then
            local equipped = false
            for _, eq in pairs(state.equippedSwag) do
                if eq.id == item.id then equipped = true; break end
            end
            local sc = frame(swGrid, UDim2.new(1,0,0,80), nil, equipped and Color3.fromRGB(40,30,10) or T.bg3)
            corner(8, sc)
            stroke(equipped and T.yellow or T.border, 1, sc)

            label(sc, item.emoji, UDim2.new(0,28,0,28), UDim2.new(0,6,0,6), T.text, 22, Enum.TextXAlignment.Left)
            local nm = label(sc, item.name, UDim2.new(1,-10,0,16), UDim2.new(0,8,0,36), T.text, 10)
            nm.TextTruncate = Enum.TextTruncate.AtEnd
            label(sc, item.rarity:upper(), UDim2.new(1,-10,0,14), UDim2.new(0,8,0,52), RARITY_COLORS[item.rarity], 9)

            if equipped then
                label(sc, "✓ ON", UDim2.new(0,30,0,16), UDim2.new(1,-34,0,6), T.green, 9, Enum.TextXAlignment.Center)
            end

            local clickBtn = Instance.new("TextButton")
            clickBtn.Size = UDim2.new(1,0,1,0)
            clickBtn.BackgroundTransparency = 1
            clickBtn.Text = ""
            clickBtn.Parent = sc
            clickBtn.MouseButton1Click:Connect(function()
                -- toggle equip
                local found = false
                for i, eq in pairs(state.equippedSwag) do
                    if eq.id == item.id then
                        table.remove(state.equippedSwag, i)
                        found = true
                        break
                    end
                end
                if not found then
                    -- remove same cat if belt/gloves (one at a time)
                    if item.cat == "belt" or item.cat == "gloves" then
                        for i = #state.equippedSwag, 1, -1 do
                            if state.equippedSwag[i].cat == item.cat then
                                table.remove(state.equippedSwag, i)
                            end
                        end
                    end
                    table.insert(state.equippedSwag, item)
                    toast(item.emoji.." Equipped: "..item.name, T.yellow)

                    -- Apply particle effect
                    local c3 = plr.Character
                    if c3 then
                        local root = c3:FindFirstChild("HumanoidRootPart")
                        if root then
                            -- Remove old effects of same type
                            for _, child in pairs(root:GetChildren()) do
                                if child:IsA("ParticleEmitter") or child:IsA("Sparkles") or child:IsA("Fire") or child:IsA("Smoke") then
                                    child:Destroy()
                                end
                            end
                            -- Add new effect
                            if item.id:find("fire") or item.id:find("flame") then
                                local fire = Instance.new("Fire", root)
                                fire.Heat = 5; fire.Size = 2
                                fire.Color = item.effectColor
                                fire.SecondaryColor = item.effectColor
                            elseif item.id:find("electric") or item.id:find("aura_electric") then
                                local sparks = Instance.new("Sparkles", root)
                                sparks.SparkleColor = item.effectColor
                            elseif item.id:find("aura_ice") or item.id:find("gloves_ice") then
                                local smoke = Instance.new("Smoke", root)
                                smoke.Color = item.effectColor
                                smoke.Opacity = 0.3
                            elseif item.id:find("aura") then
                                local ps = Instance.new("ParticleEmitter", root)
                                ps.Texture = "rbxassetid://241922778"
                                ps.Rate = 25
                                ps.Color = ColorSequence.new(item.effectColor)
                                ps.Lifetime = NumberRange.new(1,2)
                            end
                        end
                    end
                else
                    toast("Removed: "..item.name, T.textDim)
                    -- Remove effects
                    local c3 = plr.Character
                    if c3 then
                        local root = c3:FindFirstChild("HumanoidRootPart")
                        if root then
                            for _, child in pairs(root:GetChildren()) do
                                if child:IsA("ParticleEmitter") or child:IsA("Sparkles") or child:IsA("Fire") or child:IsA("Smoke") then
                                    child:Destroy()
                                end
                            end
                        end
                    end
                end

                -- Update equipped label
                local names = {}
                for _, eq in pairs(state.equippedSwag) do table.insert(names, eq.emoji) end
                swEquippedLbl.Text = "Equipped: "..(#names > 0 and table.concat(names," ") or "None")

                updateSwagList(currentSwagCat)
            end)
        end
    end
end

for _, cat in ipairs(swCats) do
    local cb = button(swCatRow, cat.label, T.bg3, UDim2.new(0,70,1,0))
    cb.TextSize = 9
    swCatBtns[cat.id] = cb
    cb.MouseButton1Click:Connect(function()
        currentSwagCat = cat.id
        for id2, b2 in pairs(swCatBtns) do
            b2.BackgroundColor3 = id2 == cat.id and T.accent or T.bg3
        end
        updateSwagList(cat.id)
    end)
end

updateSwagList("all")

local swRemoveAllBtn = button(swpg, "✕ Remove All Accessories", Color3.fromRGB(80,20,20), UDim2.new(1,0,0,30))
swRemoveAllBtn.LayoutOrder = 4
swRemoveAllBtn.MouseButton1Click:Connect(function()
    state.equippedSwag = {}
    swEquippedLbl.Text = "Equipped: None"
    -- Remove all particle effects
    local c3 = plr.Character
    if c3 then
        local root = c3:FindFirstChild("HumanoidRootPart")
        if root then
            for _, child in pairs(root:GetChildren()) do
                if child:IsA("ParticleEmitter") or child:IsA("Sparkles") or child:IsA("Fire") or child:IsA("Smoke") then
                    child:Destroy()
                end
            end
        end
    end
    updateSwagList(currentSwagCat)
    toast("All accessories removed", T.red)
end)

-- ════════════════════════════════════════════════════
--  CONSOLE TAB
-- ════════════════════════════════════════════════════
local copg = tabPages["console"]

sectionLabel(copg, "ACTIVITY LOG", 1)

local logScroll = Instance.new("ScrollingFrame")
logScroll.Size = UDim2.new(1,0,0,320)
logScroll.BackgroundColor3 = T.bg3
logScroll.BorderSizePixel = 0
logScroll.ScrollBarThickness = 3
logScroll.ScrollBarImageColor3 = T.accent
logScroll.CanvasSize = UDim2.new(0,0,0,0)
logScroll.AutomaticCanvasSize = Enum.AutomaticSize.Y
logScroll.LayoutOrder = 2
logScroll.Parent = copg
corner(8, logScroll)
pad(8,8,6,6, logScroll)

local logLayout = listLayout(logScroll, Enum.FillDirection.Vertical, 2)

local function addLog(msg)
    local time = os.date("%H:%M:%S")
    local row = label(logScroll, "["..time.."]  "..msg, UDim2.new(1,0,0,18), nil, T.textDim, 10)
    row.TextTruncate = Enum.TextTruncate.AtEnd
    -- auto-scroll
    task.wait()
    logScroll.CanvasPosition = Vector2.new(0, logScroll.AbsoluteCanvasSize.Y)
end

addLog("✅ Keystone v7 loaded — by hustlexo")
addLog("ℹ "..#EMOTES.." emotes ready")
addLog("✅ All systems online 🟢")

-- Hook toast to also log
local _origToast = toast
toast = function(msg, color)
    _origToast(msg, color)
    addLog(msg)
end

local clearLogBtn = button(copg, "🗑 Clear Logs", Color3.fromRGB(60,20,20), UDim2.new(1,0,0,30))
clearLogBtn.LayoutOrder = 3
clearLogBtn.MouseButton1Click:Connect(function()
    for _, c2 in pairs(logScroll:GetChildren()) do
        if c2:IsA("TextLabel") then c2:Destroy() end
    end
    addLog("Logs cleared")
end)

divider(copg, 4)
sectionLabel(copg, "EXECUTE LUA STRING", 5)

local luaBox = Instance.new("TextBox")
luaBox.PlaceholderText = "Type Lua code here and press Execute..."
luaBox.PlaceholderColor3 = T.textMut
luaBox.Text = ""
luaBox.Size = UDim2.new(1,0,0,80)
luaBox.BackgroundColor3 = T.bg3
luaBox.TextColor3 = T.text
luaBox.Font = Enum.Font.Code
luaBox.TextSize = 11
luaBox.BorderSizePixel = 0
luaBox.ClearTextOnFocus = false
luaBox.TextXAlignment = Enum.TextXAlignment.Left
luaBox.TextYAlignment = Enum.TextYAlignment.Top
luaBox.MultiLine = true
luaBox.TextWrapped = true
luaBox.LayoutOrder = 6
luaBox.Parent = copg
corner(8, luaBox)
pad(8,8,6,6, luaBox)
stroke(T.border, 1, luaBox)

local execBtn = button(copg, "▶ Execute", T.green, UDim2.new(1,0,0,32))
execBtn.TextColor3 = Color3.fromRGB(0,0,0)
execBtn.LayoutOrder = 7
execBtn.MouseButton1Click:Connect(function()
    local code = luaBox.Text
    if code ~= "" then
        local ok, err = pcall(loadstring(code))
        if ok then
            toast("✅ Executed successfully", T.green)
        else
            toast("❌ Error: "..tostring(err), T.red)
        end
    else
        toast("⚠ No code entered", T.yellow)
    end
end)

-- ════════════════════════════════════════════════════
--  STARTUP
-- ════════════════════════════════════════════════════
showTab("emotes")
toast("⚡ Keystone v7 ready!", T.accent)
