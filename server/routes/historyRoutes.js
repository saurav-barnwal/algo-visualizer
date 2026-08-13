const express = require("express");
const router = express.Router();

const SearchHistory =
  require("../models/SearchHistory");

// SAVE HISTORY
router.post("/", async (req, res) => {

  try {

    const history =
      new SearchHistory(req.body);

    await history.save();

    res.status(201).json(history);

  } catch (error) {

    res.status(500).json(error);

  }

});

// GET HISTORY
router.get("/", async (req, res) => {

  try {

    const history =
      await SearchHistory.find()
      .sort({ createdAt: -1 });

    res.json(history);

  } catch (error) {

    res.status(500).json(error);

  }

});

// DELETE ONE HISTORY
router.delete("/:id", async (req, res) => {

  try {

    await SearchHistory.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json(error);

  }

});

// CLEAR ALL HISTORY
router.delete("/", async (req, res) => {

  try {

    await SearchHistory.deleteMany({});

    res.json({
      message: "All History Deleted"
    });

  } catch (error) {

    res.status(500).json(error);

  }

});

module.exports = router;