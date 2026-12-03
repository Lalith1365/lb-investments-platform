import { Startup, User } from '../types';
import { request, tokenStore } from './client';

export { ApiError, tokenStore } from './client';

/* ---------- API response shapes ---------- */

interface ApiUser {
  id: number;
  name: string;
  email: string;
  role: 'investor' | 'startup' | 'admin';
}

interface TokenResponse {
  access_token: string;
  user: ApiUser;
}

interface ApiStartup {
  id: number;
  name: string;
  sector: string;
  description: string;
  location: string;
  founded_year: number;
  raised: number;
  goal: number;
  website: string | null;
  featured: boolean;
  investor_count: number;
  team: { id: number; name: string; role: string }[];
}

interface StartupPageResponse {
  items: ApiStartup[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}

export interface ApiInvestment {
  id: number;
  startup_id: number;
  startup_name: string;
  sector: string;
  amount: number;
  status: 'pending' | 'completed' | 'rejected';
  created_at: string;
}

export interface DashboardSummary {
  total_invested: number;
  pending_amount: number;
  active_investments: number;
  startups_backed: number;
  sectors_count: number;
  watchlist_count: number;
  allocation: { sector: string; amount: number; percent: number }[];
  recent_activity: ApiInvestment[];
}

/* ---------- Adapters ---------- */

// The API stores no images, so each startup gets a stock photo picked by its id.
const LOGO_POOL = [
  'https://images.pexels.com/photos/3184290/pexels-photo-3184290.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/3683074/pexels-photo-3683074.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/3183151/pexels-photo-3183151.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/3183152/pexels-photo-3183152.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
];

export function toStartup(s: ApiStartup): Startup {
  return {
    id: String(s.id),
    name: s.name,
    logo: LOGO_POOL[s.id % LOGO_POOL.length],
    sector: s.sector,
    description: s.description,
    funding: { raised: s.raised, goal: s.goal, investors: s.investor_count },
    foundedYear: s.founded_year,
    location: s.location,
    team: s.team.map((m) => ({ name: m.name, role: m.role })),
    website: s.website ?? undefined,
    featured: s.featured,
  };
}

function toUser(u: ApiUser): User {
  return { id: String(u.id), name: u.name, email: u.email, role: u.role };
}

/* ---------- Auth ---------- */

export async function loginRequest(email: string, password: string): Promise<User> {
  const res = await request<TokenResponse>('/auth/login', { method: 'POST', body: { email, password }, auth: false });
  tokenStore.set(res.access_token);
  return toUser(res.user);
}

export async function signupRequest(
  name: string,
  email: string,
  password: string,
  role: 'investor' | 'startup'
): Promise<User> {
  const res = await request<TokenResponse>('/auth/signup', {
    method: 'POST',
    body: { name, email, password, role },
    auth: false,
  });
  tokenStore.set(res.access_token);
  return toUser(res.user);
}

export async function fetchMe(): Promise<User> {
  return toUser(await request<ApiUser>('/auth/me'));
}

/* ---------- Startups ---------- */

export interface StartupQuery {
  q?: string;
  sectors?: string[];
  minRaised?: number;
  maxRaised?: number;
  sortBy?: string;
  featured?: boolean;
  page?: number;
  pageSize?: number;
}

export interface StartupPage {
  items: Startup[];
  total: number;
  page: number;
  pages: number;
}

export async function fetchStartups(query: StartupQuery = {}): Promise<StartupPage> {
  const res = await request<StartupPageResponse>('/startups', {
    auth: false,
    params: {
      q: query.q,
      sector: query.sectors,
      min_raised: query.minRaised,
      max_raised: query.maxRaised,
      sort_by: query.sortBy,
      featured: query.featured,
      page: query.page,
      page_size: query.pageSize,
    },
  });
  return { items: res.items.map(toStartup), total: res.total, page: res.page, pages: res.pages };
}

export async function fetchStartup(id: string): Promise<Startup> {
  return toStartup(await request<ApiStartup>(`/startups/${id}`, { auth: false }));
}

/* ---------- Investments, watchlist, dashboard ---------- */

export function createInvestment(startupId: string, amount: number): Promise<ApiInvestment> {
  return request<ApiInvestment>('/investments', { method: 'POST', body: { startup_id: Number(startupId), amount } });
}

export function fetchDashboardSummary(): Promise<DashboardSummary> {
  return request<DashboardSummary>('/dashboard/summary');
}

export async function fetchWatchlistIds(): Promise<string[]> {
  const items = await request<ApiStartup[]>('/watchlist');
  return items.map((s) => String(s.id));
}

export function addToWatchlist(startupId: string): Promise<unknown> {
  return request(`/watchlist/${startupId}`, { method: 'POST' });
}

export function removeFromWatchlist(startupId: string): Promise<void> {
  return request<void>(`/watchlist/${startupId}`, { method: 'DELETE' });
}
