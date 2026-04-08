const DEVICE_ID_KEY = 'dharmik_device_id';

/** Generate or retrieve a persistent anonymous device ID */
export function getDeviceId(): string {
  if (typeof window === 'undefined') return '';

  let id = localStorage.getItem(DEVICE_ID_KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(DEVICE_ID_KEY, id);
  }
  return id;
}
