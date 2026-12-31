import { Router } from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import * as p from "../controllers/project.controller.js";
import * as b from "../controllers/brief.controller.js";

const router = Router();
const only = (role) => (req, res, next) =>
  req.user.role === role ? next() : res.status(403).json({ message: "You are not permitted to perform this action" });

router.use(requireAuth);
router.get("/", p.listProjects);
router.post("/", only("provider"), p.createProject);
router.post("/join", only("client"), p.joinProject);
router.get("/:id", b.getProject);
router.post("/:id/invite", only("provider"), p.regenerateInvite);
router.post("/:id/brief", only("provider"), b.createBrief);
router.post("/:id/analyze", only("provider"), b.analyzeProject);
router.get("/:id/versions", b.listVersions);
router.put("/:id/brief", only("provider"), b.updateItems);
router.post("/:id/brief/send", only("provider"), b.sendBrief);
router.put("/:id/review", only("client"), b.saveReview);

export default router;

