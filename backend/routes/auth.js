const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const db = require("../db");

// ================================
// LOGIN
// ================================
router.post("/login", (req, res) => {
  const { userId, password } = req.body || {};

  if (!userId || !password) {
    return res.status(400).json({
      message: "All fields required",
    });
  }

  const sql = `
    SELECT member_id, user_id, name, password, acctStatus
    FROM meddolic_user_details
    WHERE user_id = ?
    LIMIT 1
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.log(err);

      return res.status(500).json({
        message: "Server error",
      });
    }

    if (!results.length) {
      return res.status(401).json({
        message: "Invalid User ID or Password",
      });
    }

    const user = results[0];

    if (password !== user.password) {
      return res.status(401).json({
        message: "Invalid User ID or Password",
      });
    }

    if (user.acctStatus != 1) {
      return res.status(403).json({
        message: "Account inactive",
      });
    }

    const token = jwt.sign(
      {
        id: user.member_id,
        userId: user.user_id,
      },
      process.env.JWT_SECRET || "testkey",
      {
        expiresIn: "1d",
      },
    );

    return res.json({
      success: true,
      token,
      user: {
        id: user.member_id,
        userId: user.user_id,
        name: user.name,
      },
    });
  });
});

// ================================
// GENERATE TXN PASSWORD
// ================================
function generateTxnPassword(length = 6) {
  const chars = "0123456789";
  let pass = "";

  for (let i = 0; i < length; i++) {
    pass += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return pass;
}

// ================================
// GENERATE USER ID
// ================================
function generateUserId() {
  return "ST" + Math.floor(100000 + Math.random() * 900000);
}

// ================================
// REGISTER
// ================================
router.post("/register", (req, res) => {
  const { sponsorId, fullName, email, phone, country, password } = req.body;

  // VALIDATION
  if (!sponsorId || !fullName || !email || !phone || !country || !password) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  // CHECK SPONSOR
  db.query(
    `
    SELECT member_id,name
    FROM meddolic_user_details
    WHERE user_id=? AND acctStatus=1
    `,
    [sponsorId],
    (err, sponsorRows) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          success: false,
          message: "Database error",
        });
      }

      if (!sponsorRows.length) {
        return res.status(400).json({
          success: false,
          message: "Invalid Sponsor ID",
        });
      }

      const sponsorMemberId = sponsorRows[0].member_id;

      // CHECK EMAIL
      db.query(
        `
        SELECT member_id
        FROM meddolic_user_details
        WHERE email_id=?
        `,
        [email],
        (err, emailRows) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: "Database error",
            });
          }

          if (emailRows.length) {
            return res.status(400).json({
              success: false,
              message: "Email already exists",
            });
          }

          // CHECK PHONE
          db.query(
            `
            SELECT member_id
            FROM meddolic_user_details
            WHERE phone=?
            `,
            [phone],
            (err, phoneRows) => {
              if (err) {
                return res.status(500).json({
                  success: false,
                  message: "Database error",
                });
              }

              // if (phoneRows.length) {
              //   return res.status(400).json({
              //     success: false,
              //     message: "Phone number already exists",
              //   });
              // }

              const trnPassword = generateTxnPassword();

              // INSERT USER
              db.query(
                `
                INSERT INTO meddolic_user_details
                (
                  name,
                  email_id,
                  phone,
                  countryId,
                  password,
                  trnPassword,
                  sponser_id,
                  acctStatus,
                  date_time
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())
                `,
                [
                  fullName,
                  email,
                  phone,
                  country,
                  password,
                  trnPassword,
                  sponsorMemberId,
                  1,
                ],
                (err, insertResult) => {
                  if (err) {
                    console.log(err);

                    return res.status(500).json({
                      success: false,
                      message: "Registration failed",
                    });
                  }

                  const memberId = insertResult.insertId;

                  // GENERATE UNIQUE USER ID
                  const userId = generateUserId();

                  // UPDATE USER ID
                  db.query(
                    `
                    UPDATE meddolic_user_details
                    SET user_id=?
                    WHERE member_id=?
                    `,
                    [userId, memberId],
                    async (err) => {
                      if (err) {
                        return res.status(500).json({
                          success: false,
                          message: "User ID update failed",
                        });
                      }

                      // SEND MAIL
                      try {
                        const transporter = nodemailer.createTransport({
                          host: process.env.SMTP_HOST,
                          port: Number(process.env.SMTP_PORT),
                          secure: false,
                          auth: {
                            user: process.env.SMTP_EMAIL,
                            pass: process.env.SMTP_PASSWORD,
                          },
                        });

                        await transporter.sendMail({
                          from: process.env.SMTP_EMAIL,
                          to: email,
                          subject: "Sun Trade Global Account",
                          html: `
                            <h2>Account Created</h2>

                            <p>Hello ${fullName}</p>

                            <p>User ID: ${userId}</p>
                            <p>Password: ${password}</p>
                            <p>Transaction Password: ${trnPassword}</p>
                          `,
                        });
                      } catch (mailError) {
                        console.log("MAIL ERROR =>", mailError);
                      }

                      return res.status(200).json({
                        success: true,
                        message: "Registration successful",
                        userId,
                      });
                    },
                  );
                },
              );
            },
          );
        },
      );
    },
  );
});
// ================================
// GET COUNTRIES
// ================================
router.get("/countries", (req, res) => {
  db.query(
    `
    SELECT country_id, countryName
    FROM meddolic_config_country_list
    WHERE status = 1
    ORDER BY countryName ASC
    `,
    (err, results) => {
      if (err) {
        console.log(err);

        return res.status(500).json({
          success: false,
          message: "Failed to fetch countries",
        });
      }

      return res.json({
        success: true,
        countries: results,
      });
    },
  );
});
router.get("/sponsor/:userId", (req, res) => {
  const { userId } = req.params;

  db.query(
    `
    SELECT name
    FROM meddolic_user_details
    WHERE user_id=? AND acctStatus=1
    `,
    [userId],
    (err, results) => {
      if (err) {
        return res.status(500).json({
          success: false,
        });
      }

      if (!results.length) {
        return res.status(404).json({
          success: false,
          message: "Invalid Sponsor ID",
        });
      }

      return res.json({
        success: true,
        name: results[0].name,
      });
    },
  );
});
module.exports = router;
