import express from "express";
import { getAllContacts, getContact, postContact, putContact, patchContact, deleteContact } from "../Controllers/contactController.js";

const router = express.Router();

router.get("/", getAllContacts);

router.get("/:id", getContact);

router.post("/", postContact);

router.put("/:id", putContact);

router.patch("/:id", patchContact);

router.delete("/:id", deleteContact);

export default router;