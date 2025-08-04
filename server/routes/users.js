const express = require("express");
const router = express.Router();
const admin = require("firebase-admin");

const db = admin.firestore();

// GET /api/users - 모든 사용자 조회
router.get("/", async (req, res) => {
  try {
    const usersSnapshot = await db.collection("users").get();
    const users = [];
    usersSnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/users - 새 사용자 생성
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;

    const userRef = await db.collection("users").add({
      name,
      email,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const userDoc = await userRef.get();
    res.status(201).json({ id: userRef.id, ...userDoc.data() });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/users/:id - 특정 사용자 조회
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const userDoc = await db.collection("users").doc(id).get();
    if (!userDoc.exists) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ id: userDoc.id, ...userDoc.data() });
  } catch (error) {
    console.error("Error fetching user:", error);
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/users/:id - 사용자 정보 수정
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    await db.collection("users").doc(id).update({
      name,
      email,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const userDoc = await db.collection("users").doc(id).get();
    res.json({ id: userDoc.id, ...userDoc.data() });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/users/:id - 사용자 삭제
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.collection("users").doc(id).delete();
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
