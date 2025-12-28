import { Router } from "express";
import { URLController } from "../modules/url.controller";

const router = Router();

router.post("/", URLController.createNewURL);
router.get("/", URLController.retreiveAllURLs);
router.get("/:shortCode", URLController.retreiveURLFromShortCode);
router.patch("/:shortCode", URLController.updateURL);
router.delete("/:shortCode", URLController.deleteURL);
router.get("/:shortCode/clicks", URLController.retreiveStats);

export default router;
