import express from "express";
var router = express.Router();

/* GET home page. */
router.get("/", function (req, res, next) {
  console.log("server has started");
  res.render("index", { title: "Express" });
});

export default router;
