// Custom route reuse strategy for Angular
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';
import { ReuseCacheService } from './reuse-cache.service';
import { ReusePolicyService } from './reuse-policy.service';

// Helper to generate a unique route ID from the route snapshot
function routeIdFrom(s: ActivatedRouteSnapshot): string {
  const parts = s.pathFromRoot.map(r => r.routeConfig?.path ?? '').filter(p => p !== undefined);
  const id = parts.join('/');
  return id === '' ? '/' : id; // normalize '' to '/'
}

@Injectable()
export class CustomReuseStrategy implements RouteReuseStrategy {
  // Inject cache and policy service
  constructor(
    private cache: ReuseCacheService,
    private reusePolicyService: ReusePolicyService
  ) {}

  /**
   * Determines if a route should be reusable (cached and restored).
   * Checks static route data and the current policy toggle.
   */
  private isReusable(s: ActivatedRouteSnapshot): boolean {
    if (!s.routeConfig) return false;

    // Static flag from route data (e.g., data: { reuse: true })
    const dataFlag = s.data?.['reuse'] === true;

    // For Home route, only reuse if toggle is ON
    const id = routeIdFrom(s);
    if (id === '/') return dataFlag && this.reusePolicyService.reuseEnabled;

    // For other routes, obey dataFlag and policy toggle
    return dataFlag && this.reusePolicyService.reuseEnabled;
  }

  /**
   * Called by Angular to decide if the route should be detached and stored.
   */
  shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return this.isReusable(route);
  }

  /**
   * Stores the detached route handle in the cache.
   */
  store(route: ActivatedRouteSnapshot, handle: DetachedRouteHandle | null): void {
    if (!handle) return;
    const key = this.cache.makeKey(route);
    this.cache.set(key, handle);
  }

  /**
   * Called by Angular to decide if a stored route should be re-attached.
   */
  shouldAttach(route: ActivatedRouteSnapshot): boolean {
    if (!this.isReusable(route)) return false;
    return this.cache.has(this.cache.makeKey(route));
  }

  /**
   * Retrieves the stored route handle from the cache.
   */
  retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    if (!this.isReusable(route)) return null;
    const key = this.cache.makeKey(route);
    const h = this.cache.get(key) ?? null;
    return h;
  }

  /**
   * Determines if the future route should reuse the current route instance.
   */
  shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    return future.routeConfig === curr.routeConfig;
  }
}
