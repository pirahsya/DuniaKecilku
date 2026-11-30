/**
 * Fondasi layanan musik latar (BGM) opsional.
 * Sesuai keputusan proyek: BGM bersifat opsional, default nonaktif (false),
 * tidak pernah autoplay, dan mendukung audio ducking saat narasi aktif.
 */
class BgmService {
  private enabled = false;
  private ducked = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isDucked(): boolean {
    return this.ducked;
  }

  public setEnabled(nextEnabled: boolean): boolean {
    this.enabled = nextEnabled;
    if (import.meta.env.DEV) {
      console.debug(`[BGM Placeholder] BGM ${nextEnabled ? 'diaktifkan' : 'dimatikan'}.`);
    }
    return this.enabled;
  }

  public setDucked(ducked: boolean): void {
    this.ducked = ducked;
  }
}

export const bgmService = new BgmService();
