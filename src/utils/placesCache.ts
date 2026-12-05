import { BRANCH_DIRECTORY, type ClinicBranchConfig } from '../data/clinicData';

export interface GoogleReviewData {
  authorName: string;
  authorUri?: string;
  authorPhotoUri?: string;
  rating: number;
  relativeTime?: string;
  text: string;
  googleMapsUri?: string;
}

export interface BranchPlaceData {
  branchId: ClinicBranchConfig['id'];
  placeId?: string;
  displayName?: string;
  formattedAddress?: string;
  location?: google.maps.LatLngLiteral;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews: GoogleReviewData[];
  status: 'idle' | 'loading' | 'success' | 'empty' | 'error';
  errorMessage?: string;
  updatedAt?: number;
}

const PLACES_CACHE_KEY = 'sunat_nano_google_places_cache_v1';
const QUOTA_COOLDOWN_KEY = 'sunat_nano_gmp_quota_cooldown_until';
const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // 12 jam agar hemat kuota API
const QUOTA_COOLDOWN_MS = 30 * 60 * 1000; // 30 menit cooldown jika kuota habis

type CachedPlacesMap = Partial<Record<ClinicBranchConfig['id'], BranchPlaceData>>;

function getStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Ignore restricted storage environments (private browsing / iframe)
  }
  return null;
}

export function buildBaselineBranchData(
  branchId: ClinicBranchConfig['id']
): BranchPlaceData {
  const dir = BRANCH_DIRECTORY.find((item) => item.id === branchId);
  return {
    branchId,
    displayName: dir?.clinicName,
    formattedAddress: dir?.fallbackAddress,
    rating: dir?.fallbackRating,
    userRatingCount: dir?.fallbackReviewCount,
    googleMapsUri: dir?.mapsSearchUrl,
    reviews: [],
    status: 'empty',
  };
}

export function readCachedPlacesMap(): CachedPlacesMap {
  const storage = getStorage();
  if (!storage) return {};
  try {
    const raw = storage.getItem(PLACES_CACHE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as CachedPlacesMap;
  } catch {
    return {};
  }
}

export function getInitialBranchesData(): Record<ClinicBranchConfig['id'], BranchPlaceData> {
  const cached = readCachedPlacesMap();
  const branchIds: ClinicBranchConfig['id'][] = ['bangkalan', 'surabaya', 'sidoarjo'];

  const result = {} as Record<ClinicBranchConfig['id'], BranchPlaceData>;

  for (const id of branchIds) {
    const baseline = buildBaselineBranchData(id);
    const cachedEntry = cached[id];

    if (cachedEntry && (cachedEntry.formattedAddress || cachedEntry.reviews?.length)) {
      result[id] = {
        ...baseline,
        ...cachedEntry,
        branchId: id,
        displayName: cachedEntry.displayName || baseline.displayName,
        formattedAddress: cachedEntry.formattedAddress || baseline.formattedAddress,
        rating: typeof cachedEntry.rating === 'number' ? cachedEntry.rating : baseline.rating,
        userRatingCount:
          typeof cachedEntry.userRatingCount === 'number'
            ? cachedEntry.userRatingCount
            : baseline.userRatingCount,
        googleMapsUri: cachedEntry.googleMapsUri || baseline.googleMapsUri,
        reviews: Array.isArray(cachedEntry.reviews) ? cachedEntry.reviews : [],
        status: cachedEntry.reviews && cachedEntry.reviews.length > 0 ? 'success' : 'empty',
      };
    } else {
      result[id] = baseline;
    }
  }

  return result;
}

export function isBranchCacheFresh(branchId: ClinicBranchConfig['id']): boolean {
  const cached = readCachedPlacesMap()[branchId];
  if (!cached || typeof cached.updatedAt !== 'number') return false;
  const hasCoreData = Boolean(cached.formattedAddress && cached.reviews && cached.reviews.length > 0);
  if (!hasCoreData) return false;
  return Date.now() - cached.updatedAt < CACHE_TTL_MS;
}

export function saveBranchesToCache(
  branches: Record<ClinicBranchConfig['id'], BranchPlaceData>
): void {
  const storage = getStorage();
  if (!storage) return;

  try {
    const existing = readCachedPlacesMap();
    const nextCache: CachedPlacesMap = { ...existing };

    (['bangkalan', 'surabaya', 'sidoarjo'] as const).forEach((id) => {
      const incoming = branches[id];
      const prev = existing[id];
      if (!incoming || incoming.status !== 'success') return;

      nextCache[id] = {
        branchId: id,
        placeId: incoming.placeId || prev?.placeId,
        displayName: incoming.displayName || prev?.displayName,
        formattedAddress: incoming.formattedAddress || prev?.formattedAddress,
        location: incoming.location || prev?.location,
        rating: typeof incoming.rating === 'number' ? incoming.rating : prev?.rating,
        userRatingCount:
          typeof incoming.userRatingCount === 'number'
            ? incoming.userRatingCount
            : prev?.userRatingCount,
        googleMapsUri: incoming.googleMapsUri || prev?.googleMapsUri,
        reviews:
          incoming.reviews && incoming.reviews.length > 0
            ? incoming.reviews
            : prev?.reviews ?? [],
        status: 'success',
        updatedAt: Date.now(),
      };
    });

    storage.setItem(PLACES_CACHE_KEY, JSON.stringify(nextCache));
  } catch {
    // Ignore quota or serialization errors in restricted environments
  }
}

export function isQuotaInCooldown(): boolean {
  const storage = getStorage();
  if (!storage) return false;
  try {
    const raw = storage.getItem(QUOTA_COOLDOWN_KEY);
    if (!raw) return false;
    const until = Number(raw);
    if (!Number.isFinite(until)) return false;
    if (Date.now() < until) return true;
    storage.removeItem(QUOTA_COOLDOWN_KEY);
    return false;
  } catch {
    return false;
  }
}

export function markQuotaCooldown(): void {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(QUOTA_COOLDOWN_KEY, String(Date.now() + QUOTA_COOLDOWN_MS));
  } catch {
    // Ignore storage errors
  }
}
