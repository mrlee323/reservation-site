const express = require("express");
const router = express.Router();
const admin = require("firebase-admin");

const db = admin.firestore();

// GET /api/reservations - 모든 예약 조회
router.get("/", async (req, res) => {
  try {
    const reservationsSnapshot = await db.collection("reservations").get();
    const reservations = [];
    reservationsSnapshot.forEach((doc) => {
      reservations.push({ id: doc.id, ...doc.data() });
    });
    res.json(reservations);
  } catch (error) {
    console.error("Error fetching reservations:", error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/reservations - 새 예약 생성
router.post("/", async (req, res) => {
  try {
    const { userId, serviceId, date, groupSize } = req.body;

    const reservationRef = await db.collection("reservations").add({
      userId,
      serviceId,
      date,
      groupSize,
      status: "pending",
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    });

    const reservationDoc = await reservationRef.get();
    res.status(201).json({ id: reservationRef.id, ...reservationDoc.data() });
  } catch (error) {
    console.error("Error creating reservation:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/reservations/:id - 특정 예약 조회
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const reservationDoc = await db.collection("reservations").doc(id).get();
    if (!reservationDoc.exists) {
      return res.status(404).json({ error: "Reservation not found" });
    }

    res.json({ id: reservationDoc.id, ...reservationDoc.data() });
  } catch (error) {
    console.error("Error fetching reservation:", error);
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/reservations/:id - 예약 상태 수정
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status, date, groupSize } = req.body;

    const updateData = {
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    };

    if (status) updateData.status = status;
    if (date) updateData.date = date;
    if (groupSize) updateData.groupSize = groupSize;

    await db.collection("reservations").doc(id).update(updateData);

    const reservationDoc = await db.collection("reservations").doc(id).get();
    res.json({ id: reservationDoc.id, ...reservationDoc.data() });
  } catch (error) {
    console.error("Error updating reservation:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/reservations/:id - 예약 삭제
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await db.collection("reservations").doc(id).delete();
    res.status(204).send();
  } catch (error) {
    console.error("Error deleting reservation:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/reservations/user/:userId - 사용자별 예약 조회
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const reservationsSnapshot = await db
      .collection("reservations")
      .where("userId", "==", userId)
      .get();

    const reservations = [];
    reservationsSnapshot.forEach((doc) => {
      reservations.push({ id: doc.id, ...doc.data() });
    });
    res.json(reservations);
  } catch (error) {
    console.error("Error fetching user reservations:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
