import express from "express";
import { getBusDetails, searchBuses, searchLocations } from "../controllers/bus.js";

const router = express.Router();

router.get("/search", searchBuses);
router.get("/locations", searchLocations);
router.get("/:busId", getBusDetails);

export default router;
