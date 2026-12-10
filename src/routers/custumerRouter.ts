import express from "express";
import customerControll from "../controllers/customerControll";

const router = express.Router();

router.get("/:id", customerControll.getCustomer);

router.get("/", customerControll.getCustomers);

router.post("/", customerControll.postCustomer);

router.patch("/:id", customerControll.patchCustomer);

router.delete("/:id", customerControll.deleteCustomer);

export default router;
