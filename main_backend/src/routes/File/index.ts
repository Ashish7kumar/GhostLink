import { Router } from "express";
import Controller from './../../Controller/index.js';
const fileRouter = Router();
fileRouter.post('/upload', Controller.uploadFileController);

export default fileRouter;
