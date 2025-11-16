const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

const itemAdd = require("../controllers/item/itemAdd");
const itemList = require("../controllers/item/itemList");
const itemEdit = require("../controllers/item/itemEdit");
const itemDone = require("../controllers/item/itemDone");
const itemRemove = require("../controllers/item/itemRemove");

router.post("/item/add", auth(["ListOwner", "ListMember"]), itemAdd);
router.get("/item/list", auth(["ListOwner", "ListMember"]), itemList);
router.post("/item/edit", auth(["ListOwner", "ListMember"]), itemEdit);
router.post("/item/done", auth(["ListOwner", "ListMember"]), itemDone);
router.delete("/item/remove", auth(["ListOwner", "ListMember"]), itemRemove);

module.exports = router;
