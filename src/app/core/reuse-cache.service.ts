import { Injectable, Inject, Optional, InjectionToken } from '@angular/core';

export const REUSE_CACHE_MAX = new InjectionToken<number>('REUSE_CACHE_MAX');
import { DetachedRouteHandle, ActivatedRouteSnapshot } from '@angular/router';


export type KeyFn = (s: ActivatedRouteSnapshot) => string;

function defaultKey(snapshot: ActivatedRouteSnapshot): string {
  const path = snapshot.pathFromRoot
    .map(s => s.routeConfig?.path)
    .filter(Boolean)
    .join('/');
  const params = JSON.stringify(snapshot.params ?? {});
  // include only the query params that affect content
  const { page, filter, tab } = snapshot.queryParams ?? {};
  const query = JSON.stringify({ page, filter, tab });
  return `${path}?p=${params}&q=${query}`;
}


@Injectable({ providedIn: 'root' })
export class ReuseCacheService {
  private store = new Map<string, DetachedRouteHandle>();
  private order: string[] = []; // LRU order (oldest at index 0)
  public makeKey: KeyFn = defaultKey

  constructor(
    @Optional() @Inject(REUSE_CACHE_MAX) private max: number = 12
    
  ) {}

  has(key: string) { return this.store.has(key); }
  get(key: string) {
    const h = this.store.get(key);
    if (!h) return undefined;
    this.touch(key);
    return h;
  }
  set(key: string, handle: DetachedRouteHandle) {
    if (this.store.has(key)) this.order = this.order.filter(k => k !== key);
    this.store.set(key, handle);
    this.order.push(key);
    this.evictIfNeeded();
  }
  delete(key: string) {
    if (this.store.delete(key)) {
      this.order = this.order.filter(k => k !== key);
    }
  }
  clear(predicate?: (key: string) => boolean) {
    if (!predicate) { this.store.clear(); this.order = []; return; }
    for (const k of [...this.order]) if (predicate(k)) this.delete(k);
  }

  private evictIfNeeded() {
    while (this.order.length > this.max) {
      const oldest = this.order.shift()!;
      this.store.delete(oldest);
    }
  }
  private touch(key: string) {
    this.order = this.order.filter(k => k !== key);
    this.order.push(key);
  }
}
