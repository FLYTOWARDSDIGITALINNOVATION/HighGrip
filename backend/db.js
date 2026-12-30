const dns = require("dns");
const mongoose = require("mongoose");

const MONGO_OPTIONS = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
};

/**
 * Connects to MongoDB, falling back to public DNS servers if Node's
 * c-ares resolver defaults to loopback and rejects SRV lookups, and
 * retrying once if the first connection attempt fails.
 */
async function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) {
    throw new Error("MONGO_URI environment variable is not set");
  }

  const attemptConnect = async () => {
    try {
      return await mongoose.connect(uri, MONGO_OPTIONS);
    } catch (err) {
      if (err?.syscall === "querySrv" && err?.code === "ECONNREFUSED") {
        dns.setServers(["8.8.8.8", "1.1.1.1"]);
        return await mongoose.connect(uri, MONGO_OPTIONS);
      }
      throw err;
    }
  };

  try {
    return await attemptConnect();
  } catch (firstErr) {
    console.error("MongoDB initial connection failed:", firstErr.message);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    try {
      return await attemptConnect();
    } catch (retryErr) {
      console.error("MongoDB retry connection failed:", retryErr.message);
      throw retryErr;
    }
  }
}

module.exports = connectDB;
