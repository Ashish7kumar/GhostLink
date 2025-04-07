import { Router } from "express";
import fileRouter from "./File/index.js";
const apiRouter=Router();
apiRouter.use('/files',fileRouter);
export default apiRouter;
