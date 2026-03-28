import { Router, type IRouter } from "express";
import healthRouter from "./health";
import suggestionsRouter from "./suggestions";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/suggestions", suggestionsRouter);

export default router;
