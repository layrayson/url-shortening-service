import { Url } from "../generated/prisma/client";
import { URLRepository } from "./url.repo";
import crypto from "crypto";

export class URLService {
  static async createNewURL({ original }: Pick<Url, "original">) {
    const shortCode = crypto.randomBytes(4).toString("hex");

    return await URLRepository.createNewURL({ original, shortCode });
  }
  static async retreiveURLFromShortCode({ shortCode }: Pick<Url, "shortCode">) {
    await URLRepository.incremementClicks({ shortCode });
    return await URLRepository.retreiveURL({ shortCode }).then(
      (res) => res?.original
    );
  }
  static async updateURL({
    shortCode,
    original,
  }: Pick<Url, "shortCode" | "original">) {
    return await URLRepository.updateURL({ shortCode, original });
  }
  static async deletURL({ shortCode }: Pick<Url, "shortCode">) {
    return await URLRepository.deleteURL({ shortCode });
  }
  static async retreiveStatsFromShortCode({
    shortCode,
  }: Pick<Url, "shortCode">) {
    return await URLRepository.retreiveURL({ shortCode }).then(
      (res) => res?.clicks
    );
  }
  static async retreiveAllURLs() {
    return await URLRepository.retreiveAllURLs();
  }
}
