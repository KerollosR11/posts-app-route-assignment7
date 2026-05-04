import {Router} from "express";
import * as userServices from "./users.service.js";

const router = Router();



router.post("/signup", userServices.userSignup);

router.patch("/user-update/:id", userServices.userUpdate);

router.get("/get-user/:id", userServices.getUser);

export default router;