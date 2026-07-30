import express from 'express';
import { createServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
app.use(express.json());

interface OrderBid {
  boosterId: string;
  boosterName: string;
  amount: number;
  createdAt: string;
}

type OrderStatus = 'review_pending' | 'pending' | 'leilao' | 'allocated' | 'in_progress' | 'completed' | 'disputed';

interface Order {
  id: string;
  title: string;
  customer: string;
  game: string;
  status: OrderStatus;
  totalBRL: number;
  payoutBRL: number;
  basePrice?: number;
  playMode: string;
  faction: string;
  charClass: string;
  spec: string;
  ilvl: string;
  schedule: string;
  boosterId?: string;
  boosterName?: string;
  bids?: OrderBid[];
  createdAt: string;
  updatedAt: string;
}

interface Booster {
  id: string;
  name: string;
  email: string;
  password: string;
  pix: string;
  tag: string;
  color: string;
  verified: boolean;
  completedJobs: number;
  rating: number;
  pendingBRL: number;
  releasedBRL: number;
  status: 'online' | 'offline' | 'busy';
}

let orders: Order[] = [
  { id: 'RUSH-88208', title: 'Midnight 1-80 Powerleveling VIP', customer: 'Jaina (Nemesis)', game: 'World of Warcraft', status: 'review_pending', totalBRL: 290, payoutBRL: 203, playMode: '⚡ Piloted (VPN SP)', faction: '🔵 Aliança', charClass: 'Mage', spec: 'Frost DPS', ilvl: '570 iLvl', schedule: 'Imediato / Qualquer hora', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'RUSH-88209', title: 'Nerub\'ar Palace Mythic Full Clear', customer: 'Garrosh (Azralon)', game: 'World of Warcraft', status: 'review_pending', totalBRL: 1200, payoutBRL: 840, playMode: '👥 Self-Play', faction: '🔴 Horda', charClass: 'Warrior', spec: 'Fury DPS', ilvl: '625 iLvl', schedule: 'Final de semana (Sáb 20h)', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'RUSH-88210', title: 'Mythic+ 15 Keystone Master', customer: 'Arthas (Azralon)', game: 'World of Warcraft', status: 'pending', totalBRL: 250, payoutBRL: 175, playMode: '⚡ Piloted (VPN SP)', faction: '🔴 Horda', charClass: 'Paladin', spec: 'Retribution DPS', ilvl: '615 iLvl', schedule: 'Imediato / Qualquer hora', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'RUSH-88211', title: 'Nerub\'ar Palace Heroic Clear + AOTC', customer: 'Illidan (Nemesis)', game: 'World of Warcraft', status: 'in_progress', totalBRL: 380, payoutBRL: 266, playMode: '👥 Self-Play', faction: '🔴 Horda', charClass: 'Demon Hunter', spec: 'Havoc DPS', ilvl: '618 iLvl', schedule: 'À noite (após 19h)', boosterId: 'b1', boosterName: 'Vaelastrasz [R1 Paladin]', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'RUSH-88212', title: 'Gladiator 2400 Rating (3v3 Arena)', customer: 'Sylvanas (Stormrage)', game: 'World of Warcraft', status: 'in_progress', totalBRL: 890, payoutBRL: 623, playMode: '⚡ Piloted (VPN Miami)', faction: '🔵 Aliança', charClass: 'Hunter', spec: 'Beast Mastery', ilvl: '623 iLvl', schedule: 'Madrugada', boosterId: 'b2', boosterName: 'Frostmourne [Glad DK]', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'RUSH-88213', title: 'Powerleveling 1-80 (Midnight Express)', customer: 'Thrall (Goldrinn)', game: 'World of Warcraft', status: 'completed', totalBRL: 190, payoutBRL: 133, playMode: '⚡ Piloted (VPN SP)', faction: '🔴 Horda', charClass: 'Shaman', spec: 'Enhancement', ilvl: '580 iLvl', schedule: 'Fim de semana', boosterId: 'b3', boosterName: 'Archimonde [M+ God]', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
  { id: 'RUSH-88214', title: 'Valorant Gold->Platina', customer: 'Rafael Costa', game: 'Valorant', status: 'leilao', totalBRL: 249, payoutBRL: 175, basePrice: 150, playMode: '⚡ Piloted (VPN SP)', faction: '🔴 Horda', charClass: 'Sage', spec: 'Suporte', ilvl: 'N/A', schedule: 'Imediato', bids: [{ boosterId: 'b1', boosterName: 'Vaelastrasz [R1 Paladin]', amount: 175, createdAt: new Date().toISOString() }, { boosterId: 'b4', boosterName: 'RexxarHunt', amount: 160, createdAt: new Date().toISOString() }], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
];

let boosters: Booster[] = [
  { id: 'b1', name: 'Vaelastrasz [R1 Paladin]', email: 'vael@gcgames.com', password: 'booster123', pix: 'vael.pix@gmail.com', tag: 'ELITE', color: '#ff8c00', verified: true, completedJobs: 14, rating: 4.9, pendingBRL: 441, releasedBRL: 0, status: 'online' },
  { id: 'b2', name: 'Frostmourne [Glad DK]', email: 'lucas@gcgames.com', password: 'dk123', pix: 'lucas.dk.pix@nubank.com.br', tag: 'PRO', color: '#a78bfa', verified: true, completedJobs: 9, rating: 4.8, pendingBRL: 623, releasedBRL: 150, status: 'busy' },
  { id: 'b3', name: 'Archimonde [M+ God]', email: 'rafa@gcgames.com', password: 'rafa123', pix: 'rafa.evoker@picpay.com', tag: 'GLAD', color: '#22c55e', verified: true, completedJobs: 11, rating: 5.0, pendingBRL: 133, releasedBRL: 320, status: 'online' },
  { id: 'b4', name: 'RexxarHunt', email: 'rexxar@gcgames.com', password: 'rexxar123', pix: 'rexxar@pix.com', tag: 'SPEED', color: '#3b82f6', verified: false, completedJobs: 64, rating: 4.6, pendingBRL: 100, releasedBRL: 420, status: 'offline' },
];

// --- Orders ---
app.get('/api/orders', (_req, res) => res.json(orders));

app.get('/api/orders/:id', (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  order ? res.json(order) : res.status(404).json({ error: 'Order not found' });
});

app.post('/api/orders', (req, res) => {
  const order: Order = {
    id: `RUSH-${Math.floor(10000 + Math.random() * 90000)}`,
    title: req.body.title || 'Serviço VIP',
    customer: req.body.customer || 'Cliente',
    game: req.body.game || 'World of Warcraft',
    status: req.body.status || 'review_pending',
    totalBRL: req.body.totalBRL || 0,
    payoutBRL: req.body.payoutBRL || 0,
    basePrice: req.body.basePrice,
    playMode: req.body.playMode || '⚡ Piloted (VPN SP)',
    faction: req.body.faction || '🔴 Horda',
    charClass: req.body.charClass || '',
    spec: req.body.spec || '',
    ilvl: req.body.ilvl || '',
    schedule: req.body.schedule || 'Imediato',
    bids: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  orders.unshift(order);
  res.status(201).json(order);
});

app.patch('/api/orders/:id', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  orders[idx] = { ...orders[idx], ...req.body, updatedAt: new Date().toISOString() };
  res.json(orders[idx]);
});

app.delete('/api/orders/:id', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  orders.splice(idx, 1);
  res.json({ success: true });
});

// --- Boosters ---
app.get('/api/boosters', (_req, res) => res.json(boosters));

app.get('/api/boosters/:id', (req, res) => {
  const b = boosters.find(x => x.id === req.params.id);
  b ? res.json(b) : res.status(404).json({ error: 'Booster not found' });
});

app.post('/api/boosters', (req, res) => {
  const booster: Booster = {
    id: `bst-${Math.floor(1000 + Math.random() * 9000)}`,
    name: req.body.name || 'Novo Booster',
    email: req.body.email || 'booster@gcgames.com',
    password: req.body.password || 'booster123',
    pix: req.body.pix || '',
    tag: req.body.tag || 'R1',
    color: req.body.color || '#8b5cf6',
    verified: true,
    completedJobs: 0,
    rating: 5.0,
    pendingBRL: 0,
    releasedBRL: 0,
    status: 'online',
  };
  boosters.push(booster);
  res.status(201).json(booster);
});

app.patch('/api/boosters/:id', (req, res) => {
  const idx = boosters.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Booster not found' });
  boosters[idx] = { ...boosters[idx], ...req.body };
  res.json(boosters[idx]);
});

app.delete('/api/boosters/:id', (req, res) => {
  const idx = boosters.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Booster not found' });
  boosters.splice(idx, 1);
  res.json({ success: true });
});

// --- Booster actions ---

// Claim order (booster takes a pending order)
app.post('/api/orders/:id/claim', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  if (orders[idx].status !== 'pending') return res.status(400).json({ error: 'Order not available for claiming' });
  orders[idx].status = 'allocated';
  orders[idx].boosterId = req.body.boosterId;
  orders[idx].boosterName = req.body.boosterName;
  orders[idx].updatedAt = new Date().toISOString();
  res.json(orders[idx]);
});

// Place bid on auction
app.post('/api/orders/:id/bid', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  if (orders[idx].status !== 'leilao') return res.status(400).json({ error: 'Order is not on auction' });
  if (!orders[idx].bids) orders[idx].bids = [];
  const existing = orders[idx].bids!.find(b => b.boosterId === req.body.boosterId);
  if (existing) {
    existing.amount = req.body.amount;
    existing.createdAt = new Date().toISOString();
  } else {
    orders[idx].bids!.push({ boosterId: req.body.boosterId, boosterName: req.body.boosterName, amount: req.body.amount, createdAt: new Date().toISOString() });
  }
  orders[idx].updatedAt = new Date().toISOString();
  res.json(orders[idx]);
});

// Admin accepts a bid
app.post('/api/orders/:id/accept-bid/:boosterId', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  const bid = orders[idx].bids?.find(b => b.boosterId === req.params.boosterId);
  if (!bid) return res.status(404).json({ error: 'Bid not found' });
  orders[idx].status = 'allocated';
  orders[idx].boosterId = bid.boosterId;
  orders[idx].boosterName = bid.boosterName;
  orders[idx].payoutBRL = bid.amount;
  orders[idx].updatedAt = new Date().toISOString();
  res.json(orders[idx]);
});

// Complete order -> adds to booster pendingBRL
app.post('/api/orders/:id/complete', (req, res) => {
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Order not found' });
  const order = orders[idx];
  if (order.status !== 'in_progress') return res.status(400).json({ error: 'Order must be in progress' });
  order.status = 'completed';
  order.updatedAt = new Date().toISOString();
  // Add payout to booster's pending escrow
  if (order.boosterId) {
    const bIdx = boosters.findIndex(b => b.id === order.boosterId);
    if (bIdx !== -1) {
      boosters[bIdx].pendingBRL += order.payoutBRL;
      boosters[bIdx].completedJobs += 1;
    }
  }
  res.json(order);
});

// Admin releases booster pending balance -> moves to released
app.post('/api/boosters/:id/release', (req, res) => {
  const idx = boosters.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Booster not found' });
  const b = boosters[idx];
  if (b.pendingBRL <= 0) return res.status(400).json({ error: 'No pending balance to release' });
  b.releasedBRL += b.pendingBRL;
  b.pendingBRL = 0;
  res.json(b);
});

// Admin pays booster (PIX) -> clears released balance
app.post('/api/boosters/:id/pay', (req, res) => {
  const idx = boosters.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Booster not found' });
  const b = boosters[idx];
  if (b.releasedBRL <= 0) return res.status(400).json({ error: 'No released balance to pay' });
  b.releasedBRL = 0;
  res.json(b);
});

// --- Vite in dev ---
async function start() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, '../dist')));
    app.get('*', (_req, res) => res.sendFile(path.join(__dirname, '../dist/index.html')));
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
}

start();
