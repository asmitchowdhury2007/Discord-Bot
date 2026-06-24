const express = require("express");
const router = express.Router();
const {redirectURL} = require("../controllers/urls")
router.get("/:id",redirectURL);

module.exports = router;
