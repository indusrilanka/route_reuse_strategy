import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ReusePolicyService {
  private _reuseEnabled = signal(true);

  get reuseEnabled() {
    return this._reuseEnabled();
  }

  setReuseEnabled(value: boolean) {
    this._reuseEnabled.set(value);
  }
}
