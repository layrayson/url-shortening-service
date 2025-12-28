import { prisma } from "../config/prisma";
import { Url } from "../generated/prisma/client";

export class URLRepository {
  static createNewURL({
    original,
    shortCode,
  }: Pick<Url, "shortCode" | "original">) {
    return prisma.url.create({ data: { original, shortCode } });
  }
  static retreiveURL({ shortCode }: Pick<Url, "shortCode">) {
    return prisma.url.findUnique({ where: { shortCode } });
  }
  static updateURL({
    shortCode,
    original,
  }: Pick<Url, "shortCode" | "original">) {
    return prisma.url.update({
      where: { shortCode },
      data: { original },
    });
  }
  static incremementClicks({ shortCode }: Pick<Url, "shortCode">) {
    return prisma.url.update({
      where: { shortCode },
      data: { clicks: { increment: 1 } },
    });
  }
  static deleteURL({ shortCode }: Pick<Url, "shortCode">) {
    return prisma.url.delete({ where: { shortCode } });
  }
  static retreiveAllURLs() {
    return prisma.url.findMany();
  }
}
