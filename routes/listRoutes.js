const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// controllers
const listCreate = require("../controllers/list/listCreate");
const listList = require("../controllers/list/listList");
const listGet = require("../controllers/list/listGet");
const listUpdate = require("../controllers/list/listUpdate");
const listArchive = require("../controllers/list/listArchive");
const listDelete = require("../controllers/list/listDelete");

// routes
router.post("/list/create", auth(["AuthenticatedUser", "ListOwner"]), listCreate);
router.get("/list/list", auth(["ListOwner", "ListMember"]), listList);
router.get("/list/get", auth(["ListOwner", "ListMember"]), listGet);
router.post("/list/update", auth(["ListOwner"]), listUpdate);
router.post("/list/archive", auth(["ListOwner"]), listArchive);
router.delete("/list/delete", auth(["ListOwner"]), listDelete);

module.exports = router;
