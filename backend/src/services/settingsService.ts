import { settings } from "../data/settings";
import type { AppSettings } from "../types";

export const settingsService = {
  get() {
    return settings;
  },
  update(payload: AppSettings) {
    settings.name = payload.name;
    settings.welcomeText = payload.welcomeText;
    settings.phone = payload.phone;
    settings.address = payload.address;
    settings.instagram = payload.instagram;
    settings.facebook = payload.facebook;
    settings.bannerUrl = payload.bannerUrl;
    settings.aboutText = payload.aboutText;
    return settings;
  },
};

