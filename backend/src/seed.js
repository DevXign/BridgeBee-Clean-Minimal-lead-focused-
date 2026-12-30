import bcrypt from 'bcryptjs';
import { config } from './config.js';
import { connectDb, disconnectDb } from './db.js';
import { AdminUser } from './models/AdminUser.js';
import { Course } from './models/Course.js';
import { Job } from './models/Job.js';
import { BlogPost } from './models/BlogPost.js';
import { seedCourses, seedJobs, seedPosts } from './data/seedData.js';

async function run() {
  const ok = await connectDb();
  if (!ok) {
    console.error('[seed] Cannot seed without a live MongoDB connection. Check MONGODB_URI.');
    process.exit(1);
  }

  // Upsert courses
  for (const course of seedCourses) {
    await Course.findOneAndUpdate(
      { slug: course.slug },
      { $set: course },
      { upsert: true, new: true }
    );
  }
  console.log(`[seed] Upserted ${seedCourses.length} courses.`);

  // Upsert open role pool listings (only insert if missing so admin edits persist)
  for (const job of seedJobs) {
    await Job.findOneAndUpdate(
      { slug: job.slug },
      { $setOnInsert: job },
      { upsert: true, new: true }
    );
  }
  console.log(`[seed] Ensured ${seedJobs.length} initial job listings.`);

  // Upsert editorial blog posts (only insert if missing so admin edits persist)
  for (const post of seedPosts) {
    await BlogPost.findOneAndUpdate(
      { slug: post.slug },
      { $setOnInsert: post },
      { upsert: true, new: true }
    );
  }
  console.log(`[seed] Ensured ${seedPosts.length} initial blog posts.`);

  // Upsert admin user if ADMIN_PASSWORD is provided
  if (config.adminSeed.password) {
    const existing = await AdminUser.findOne({ email: config.adminSeed.email });
    if (!existing) {
      const passwordHash = await bcrypt.hash(config.adminSeed.password, 12);
      await AdminUser.create({
        email: config.adminSeed.email,
        name: config.adminSeed.name,
        passwordHash,
        role: 'admin',
      });
      console.log(`[seed] Created admin user: ${config.adminSeed.email}`);
    } else {
      console.log(`[seed] Admin user already exists: ${config.adminSeed.email}`);
    }
  } else {
    console.warn('[seed] ADMIN_PASSWORD is empty; skipped admin user creation.');
  }

  await disconnectDb();
  process.exit(0);
}

run().catch(async (err) => {
  console.error('[seed] Failed:', err);
  await disconnectDb();
  process.exit(1);
});
