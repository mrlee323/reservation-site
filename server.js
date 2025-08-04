const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Firebase Admin SDK 초기화
const admin = require("firebase-admin");

// Firebase 설정 검증
if (!process.env.FIREBASE_PROJECT_ID) {
  throw new Error("FIREBASE_PROJECT_ID environment variable is required");
}

// 환경 변수에서 Firebase 설정 가져오기
const serviceAccount = {
  type: "service_account",
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  client_email: process.env.FIREBASE_CLIENT_EMAIL,
  client_id: process.env.FIREBASE_CLIENT_ID,
  auth_uri: "https://accounts.google.com/o/oauth2/auth",
  token_uri: "https://oauth2.googleapis.com/token",
  auth_provider_x509_cert_url: "https://www.googleapis.com/oauth2/v1/certs",
  client_x509_cert_url: process.env.FIREBASE_CLIENT_CERT_URL,
};

// Firebase 초기화
try {
  // 이미 초기화된 앱이 있는지 확인
  const apps = admin.apps;
  if (apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    console.log("Firebase Admin SDK initialized");
  } else {
    console.log("Firebase Admin SDK already initialized");
  }
} catch (error) {
  console.error("Firebase initialization error:", error.message);
  throw new Error(`Failed to initialize Firebase: ${error.message}`);
}

// 라우터 가져오기
const usersRouter = require("./server/routes/users");
const servicesRouter = require("./server/routes/services");
const reservationsRouter = require("./server/routes/reservations");

// 라우터 등록
app.use("/api/users", usersRouter);
app.use("/api/services", servicesRouter);
app.use("/api/reservations", reservationsRouter);

// 서버 상태 확인
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    firebase: true,
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`👥 Users API: http://localhost:${PORT}/api/users`);
  console.log(`📅 Reservations API: http://localhost:${PORT}/api/reservations`);
  console.log(`🎯 Services API: http://localhost:${PORT}/api/services`);
});
