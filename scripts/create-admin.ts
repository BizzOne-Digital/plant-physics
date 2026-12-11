/**
 * Create an admin account, or reset the password of an existing one.
 *   npm run admin:create -- you@example.com "a-strong-password" "Display Name"
 */
import { config } from "dotenv";
import mongoose from "mongoose";

config({ path: ".env.local" });
config();

async function main() {
  const [email, password, name = "Admin"] = process.argv.slice(2);
  if (!email || !password) throw new Error('Usage: npm run admin:create -- email "password" "Name"');
  if (password.length < 12) throw new Error("Use a password of at least 12 characters.");
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set (.env.local)");
  await mongoose.connect(process.env.MONGODB_URI);
  const { AdminUser } = await import("../src/models/AdminUser");
  const { AdminSession } = await import("../src/models/AdminSession");
  const { hashPassword } = await import("../src/lib/password");
  const user = await AdminUser.findOneAndUpdate(
    { email: email.toLowerCase().trim() },
    { $set: { passwordHash: await hashPassword(password), name } },
    { upsert: true, new: true },
  );
  // Password change signs out all existing sessions for this admin.
  await AdminSession.deleteMany({ userId: user._id });
  console.log(`Admin ready: ${user.email}`);
  await mongoose.disconnect();
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
