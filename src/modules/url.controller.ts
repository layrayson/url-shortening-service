import { Request, Response } from "express";
import { createUrlSchema, updateUrlSchema } from "./url.schema";
import { URLService } from "./url.service";
import { error } from "node:console";

export class URLController {
  static async createNewURL(req: Request, res: Response) {
    const result = createUrlSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json(result.error.flatten());

    const url = await URLService.createNewURL(result.data);

    return res.status(201).json(url);
  }

  static async retreiveURLFromShortCode(req: Request, res: Response) {
    if (!req.params.shortCode)
      return res.status(401).json({ error: "Short code is required" });
    const url = await URLService.retreiveURLFromShortCode({
      shortCode: req.params.shortCode,
    });
    if (!url) return res.status(401).json({ error: "Not found" });
    return res.redirect(url);
  }

  static async updateURL(req: Request, res: Response) {
    if (!req.params.shortCode)
      return res.status(401).json({ error: "Short code is required" });
    const result = updateUrlSchema.safeParse(req.body);
    if (!result.success) return res.status(400).json(result.error.flatten());

    const url = await URLService.updateURL({
      shortCode: req.params.shortCode,
      original: result.data.original,
    });

    return res.status(201).json(url);
  }

  static async deleteURL(req: Request, res: Response) {
    if (!req.params.shortCode)
      return res.status(401).json({ error: "Short code is required" });

    const url = await URLService.deletURL({
      shortCode: req.params.shortCode,
    });

    return res.status(201).json(url);
  }

  static async retreiveStats(req: Request, res: Response) {
    if (!req.params.shortCode)
      return res.status(401).json({ error: "Short code is required" });
    const clicks = await URLService.retreiveStatsFromShortCode({
      shortCode: req.params.shortCode,
    });
    if (clicks == undefined) res.status(401).json({ error: "Not found" });
    return res.status(201).json({ clicks });
  }

  static async retreiveAllURLs(req: Request, res: Response) {
    const urls = await URLService.retreiveAllURLs();
    return res.status(201).json({ data: urls });
  }
}
