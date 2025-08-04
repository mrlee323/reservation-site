const express = require("express");
const router = express.Router();
const admin = require("firebase-admin");

const db = admin.firestore();

// GET /api/services - 모든 서비스 조회
router.get("/", async (req, res) => {
  try {
    const servicesSnapshot = await db.collection("services").get();
    const services = [];
    servicesSnapshot.forEach((doc) => {
      services.push({ id: doc.id, ...doc.data() });
    });
    res.json(services);
  } catch (error) {
    console.error("Error fetching services:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/services - 새 서비스 생성
router.post("/", async (req, res) => {
  try {
    const { name, description, price, duration, maxGroupSize } = req.body;

    const serviceRef = await db.collection("services").add({
      name,
      description,
      price,
      duration,
      maxGroupSize,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const serviceDoc = await serviceRef.get();
    res.status(201).json({ id: serviceRef.id, ...serviceDoc.data() });
  } catch (error) {
    console.error("Error creating service:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/services/:id - 특정 서비스 조회
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const serviceDoc = await db.collection("services").doc(id).get();
    if (!serviceDoc.exists) {
      return res.status(404).json({ error: "Service not found" });
    }

    res.json({ id: serviceDoc.id, ...serviceDoc.data() });
  } catch (error) {
    console.error("Error fetching service:", error);
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/services/:id - 서비스 정보 수정
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, duration, maxGroupSize } = req.body;

    await db.collection("services").doc(id).update({
      name,
      description,
      price,
      duration,
      maxGroupSize,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const serviceDoc = await db.collection("services").doc(id).get();
    res.json({ id: serviceDoc.id, ...serviceDoc.data() });
  } catch (error) {
    console.error("Error updating service:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/services/:id - 서비스 삭제
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.collection("services").doc(id).delete();
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting service:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
