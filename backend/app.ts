import express from "express";
import type {Request,Response} from "express";
export const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/test',(_:Request,res:Response) => {
  console.log('[test]:Pass');
  res.json({result:"working fine"});
}) 