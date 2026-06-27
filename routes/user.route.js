const express = require("express")
const router = express.Router();
const { createUser, getUser, updateUser, deleteUser  } = require("../controller/user.controller")

router.post("/create", createUser);
router.get("/get", getUser);
router.patch("/update/:id",updateUser );
router.delete("/delete/:id", deleteUser)

module.exports = router;