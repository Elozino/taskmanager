import { Request, Response } from "express";

const exportTaskReport = async (req: Request, res: Response) => {
  try {

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
const exportUserReport = async (req: Request, res: Response) => {
  try {

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


export{
  exportTaskReport,
  exportUserReport,
}