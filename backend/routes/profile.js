const express = require("express");
const router = express.Router();
const db = require("../db");

// ================================
// GET PROFILE
// ================================

router.get("/:userId", (req, res) => {
  const { userId } = req.params;

  db.query(
    `
    SELECT
      name,
      user_id,
      phone,
      email_id,
      countryId,
      topupFlag
    FROM meddolic_user_details
    WHERE user_id=?
    LIMIT 1
    `,
    [userId],
    (err, results) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      if (!results.length) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      return res.json({
        success: true,
        user: results[0],
      });
    },
  );
});

// ================================
// UPDATE PROFILE
// ================================

router.post("/update", (req, res) => {
  const { userId, name, phone, email, country } = req.body;

  db.query(
    `
    UPDATE meddolic_user_details
    SET
      name=?,
      phone=?,
      email_id=?,
      countryId=?
    WHERE user_id=?
    `,
    [name, phone, email, country, userId],
    (err) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          success: false,
          message: "Profile update failed",
        });
      }

      return res.json({
        success: true,
        message: "Profile updated successfully",
      });
    },
  );
});

module.exports = router;
