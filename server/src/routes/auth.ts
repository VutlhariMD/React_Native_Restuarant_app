import { NextFunction, Request,Response, } from "express";
import jwt from 'jsonwebtoken'


export interface AuthRequest extends Request {
  user?: { id: number; role: string };
}


export const requireAuth =(req:Request, res: Response,next: NextFunction) =>{
    const header=req.headers.authorization;

    if(!header?.startsWith('Beaerer')){
      return  res.status(404).json({message: "Not authenticated"})
    }
    try{
       const payload = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET as string) as {
      id: number;
      role: string;
    };
    req. = { id: payload.id, role: payload.role };
    next();
        
    }catch{
        res.status(401).json({message: 'Invalid or expired token'})
    } 
};
export const requireAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access only' });
  }
  next();
};