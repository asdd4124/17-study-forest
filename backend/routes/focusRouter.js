import express from "express";
import * as focusController from "../controllers/focusController.js";
import requireStudyToken from "../middlewares/requireStudyToken.js";

const focusRouter = express.Router();

// 집중 완료 API (/focus-sessions/{sessionId}/complete, 입장 표 필요)
focusRouter.patch("/:sessionId/complete", requireStudyToken, focusController.completeFocus);

export default focusRouter;
