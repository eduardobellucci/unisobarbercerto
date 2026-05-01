import { Router } from "express";
import { appointmentsController } from "../controllers/appointmentsController";
import { authController } from "../controllers/authController";
import { barbersController } from "../controllers/barbersController";
import { dashboardController } from "../controllers/dashboardController";
import { schedulesController } from "../controllers/schedulesController";
import { servicesController } from "../controllers/servicesController";
import { settingsController } from "../controllers/settingsController";

export const router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
});

router.get("/barbers", barbersController.list);
router.get("/barbers/:id", barbersController.get);
router.post("/barbers", barbersController.create);
router.put("/barbers/:id", barbersController.update);
router.delete("/barbers/:id", barbersController.remove);

router.get("/services", servicesController.list);
router.get("/services/:id", servicesController.get);
router.post("/services", servicesController.create);
router.put("/services/:id", servicesController.update);
router.delete("/services/:id", servicesController.remove);

router.get("/appointments", appointmentsController.list);
router.post("/appointments", appointmentsController.create);
router.put("/appointments/:id/cancel", appointmentsController.cancel);
router.put("/appointments/:id/status", appointmentsController.updateStatus);

router.get("/schedules", schedulesController.list);
router.post("/schedules", schedulesController.create);
router.delete("/schedules/:id", schedulesController.remove);

router.post("/auth/login", authController.login);
router.get("/dashboard/summary", dashboardController.summary);

router.get("/settings", settingsController.get);
router.put("/settings", settingsController.update);

