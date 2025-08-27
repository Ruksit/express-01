import express from "express";
import {
  createMember,
  deleteMember,
  editMember,
  getMembers,
} from "./controller/membersController.js";

const router = express.Router();

router.post("/members", createMember);

router.get("/members", getMembers);

router.delete("/members/:id", deleteMember);

router.put("/members/:id", editMember);


export default router;
