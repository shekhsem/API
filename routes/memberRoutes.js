const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const memberList = require("../controllers/member/memberList");
const memberInvite = require("../controllers/member/memberInvite");
const memberRemove = require("../controllers/member/memberRemove");
const memberLeave = require("../controllers/member/memberLeave");

router.get("/member/list", auth(["ListOwner", "ListMember"]), memberList);
router.post("/member/invite", auth(["ListOwner"]), memberInvite);
router.delete("/member/remove", auth(["ListOwner"]), memberRemove);
router.delete("/member/leave", auth(["ListMember"]), memberLeave);

module.exports = router;
