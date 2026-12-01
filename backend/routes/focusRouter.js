import express from "express";
import * as focusController from "../controllers/focusController.js";

const focusRouter = express.Router();

// 집중 완료 API (/focus-sessions/{sessionId}/complete)
focusRouter.patch("/:sessionId/complete", focusController.completeFocus);

export default focusRouter;
