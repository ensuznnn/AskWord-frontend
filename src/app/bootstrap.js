import { setupGlobalError } from "@/shared/utils/setupGlobalError";
import { setupInterceptors } from "@/lib/setupInterceptors";
import { setupLogoutSync } from "@/features/auth/utils/syncLogout";
import { initAuth } from "@/features/auth/services/initAuth";

let booted = false;

export const bootstrapApp = async () => {
  if (booted) return;
  booted = true;

  setupGlobalError();
  setupInterceptors();
  setupLogoutSync();

  await initAuth();
};
