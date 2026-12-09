import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  INITIAL_ESTATE_SALES,
  STORE_ITEMS,
  calculateCartSummary,
  validateConsultationInput,
  validateEmail,
} from './shared/catalog.ts';
import type {
  CartItem,
  ConsultationRequest,
  EstateSale,
  FulfillmentMethod,
  OrderRecord,
  SaleRsvpRecord,
  StoreItem,
} from './shared/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface PersistedState {
  sales: EstateSale[];
  inventory: StoreItem[];
  rsvps: SaleRsvpRecord[];
  orders: OrderRecord[];
  consultations: ConsultationRequest[];
  newsletterEmails: string[];
}

const DATA_DIR = path.resolve(__dirname, '.data');
const DATA_FILE = path.join(DATA_DIR, 'cessi_store.json');

function loadState(): PersistedState {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        sales: parsed.sales && parsed.sales.length > 0 ? parsed.sales : structuredClone(INITIAL_ESTATE_SALES),
        inventory: parsed.inventory && parsed.inventory.length > 0 ? parsed.inventory : structuredClone(STORE_ITEMS),
        rsvps: parsed.rsvps ?? [],
        orders: parsed.orders ?? [],
        consultations: parsed.consultations ?? [],
        newsletterEmails: parsed.newsletterEmails ?? [],
      };
    }
  } catch (err) {
    console.warn('Could not read persisted store, using defaults:', err);
  }
  return {
    sales: structuredClone(INITIAL_ESTATE_SALES),
    inventory: structuredClone(STORE_ITEMS),
    rsvps: [],
    orders: [],
    consultations: [],
    newsletterEmails: [],
  };
}

function saveState(state: PersistedState): void {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist store state:', err);
  }
}

async function createAppServer() {
  const app = express();
  const state = loadState();

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, city: 'Springfield, MO' });
  });

  app.get('/api/sales', (_req, res) => {
    res.json({ sales: state.sales, recentRsvps: state.rsvps.slice(-10) });
  });

  app.post('/api/sales/:id/rsvp', (req, res) => {
    const sale = state.sales.find((s) => s.id === req.params.id);
    if (!sale) {
      res.status(404).json({ error: 'Estate sale not found.' });
      return;
    }

    const fullName = String(req.body?.fullName ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const timeWindow = String(req.body?.timeWindow ?? 'Day 1 · 9:00 AM Opening').trim();

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please provide your full name for the entry pass.' });
      return;
    }
    if (!validateEmail(email)) {
      res.status(400).json({ error: 'Please provide a valid email address for pass delivery.' });
      return;
    }

    const passCode = `PASS-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SaleRsvpRecord = {
      passCode,
      saleId: sale.id,
      saleTitle: sale.title,
      fullName,
      email,
      timeWindow,
      createdAt: new Date().toISOString(),
    };

    sale.rsvpCount += 1;
    state.rsvps.push(record);
    saveState(state);

    res.status(201).json({ rsvp: record, sale });
  });

  app.get('/api/store', (_req, res) => {
    res.json({ items: state.inventory });
  });

  app.post('/api/orders', (req, res) => {
    const customerName = String(req.body?.customerName ?? '').trim();
    const customerEmail = String(req.body?.customerEmail ?? '').trim();
    const customerPhone = String(req.body?.customerPhone ?? '').trim();
    const fulfillment: FulfillmentMethod = req.body?.fulfillment === 'delivery' ? 'delivery' : 'pickup';
    const address = String(req.body?.address ?? '').trim();
    const requestedItems = Array.isArray(req.body?.items) ? req.body.items : [];

    if (customerName.length < 2) {
      res.status(400).json({ error: 'Please enter your full name to complete the reservation.' });
      return;
    }
    if (!validateEmail(customerEmail)) {
      res.status(400).json({ error: 'Please enter a valid email address for your receipt.' });
      return;
    }
    if (customerPhone.length < 7) {
      res.status(400).json({ error: 'Please enter a contact phone number for pickup or delivery coordination.' });
      return;
    }
    if (fulfillment === 'delivery' && address.length < 6) {
      res.status(400).json({ error: 'Please enter your Springfield delivery street address.' });
      return;
    }
    if (requestedItems.length === 0) {
      res.status(400).json({ error: 'Your shopping bag is currently empty.' });
      return;
    }

    const cartEntries: CartItem[] = [];
    for (const line of requestedItems) {
      const storeItem = state.inventory.find((i) => i.id === line?.id);
      const qty = Number(line?.quantity ?? 0);
      if (!storeItem || qty < 1) {
        res.status(400).json({ error: 'One or more items in your bag are unavailable.' });
        return;
      }
      if (storeItem.inStock < qty) {
        res.status(409).json({
          error: `Only ${storeItem.inStock} remaining of "${storeItem.name}".`,
        });
        return;
      }
      cartEntries.push({ item: storeItem, quantity: qty });
    }

    for (const entry of cartEntries) {
      entry.item.inStock = Math.max(0, entry.item.inStock - entry.quantity);
    }

    const summary = calculateCartSummary(cartEntries, fulfillment);
    const orderNumber = `CT-${Math.floor(1040 + state.orders.length + Math.random() * 900)}`;

    const order: OrderRecord = {
      orderNumber,
      customerName,
      customerEmail,
      customerPhone,
      fulfillment,
      address: fulfillment === 'pickup' ? 'Springfield Showroom Pickup (Appointment Confirmed)' : address,
      items: cartEntries.map((c) => ({
        id: c.item.id,
        name: c.item.name,
        quantity: c.quantity,
        unitPrice: c.item.price,
      })),
      summary,
      createdAt: new Date().toISOString(),
    };

    state.orders.push(order);
    saveState(state);

    res.status(201).json({ order, items: state.inventory });
  });

  app.get('/api/consultations', (_req, res) => {
    res.json({ count: state.consultations.length });
  });

  app.post('/api/consultations', (req, res) => {
    const fullName = String(req.body?.fullName ?? '').trim();
    const email = String(req.body?.email ?? '').trim();
    const phone = String(req.body?.phone ?? '').trim();
    const neighborhood = String(req.body?.neighborhood ?? 'Springfield Metro').trim();
    const timeline = String(req.body?.timeline ?? 'Within 30 Days').trim();
    const selectedServices: string[] = Array.isArray(req.body?.selectedServices)
      ? req.body.selectedServices.map(String)
      : [];
    const notes = String(req.body?.notes ?? '').trim();

    const validationError = validateConsultationInput({
      fullName,
      email,
      selectedServices,
    });
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }

    const record: ConsultationRequest = {
      id: `CONS-${Date.now().toString().slice(-5)}`,
      fullName,
      email,
      phone,
      neighborhood,
      timeline,
      selectedServices,
      notes,
      createdAt: new Date().toISOString(),
    };

    state.consultations.push(record);
    saveState(state);

    res.status(201).json({ consultation: record });
  });

  app.post('/api/newsletter', (req, res) => {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    if (!validateEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const alreadyJoined = state.newsletterEmails.includes(email);
    if (!alreadyJoined) {
      state.newsletterEmails.push(email);
      saveState(state);
    }

    res.status(alreadyJoined ? 200 : 201).json({
      subscribed: true,
      alreadyJoined,
      email,
      message: alreadyJoined
        ? 'You are already on Cessi Triplett’s estate sale & arrival list.'
        : 'Welcome to our list. You will receive early estate sale notices and curated arrivals.',
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cessi Triplett server running on http://0.0.0.0:${PORT}`);
  });
}

createAppServer();
