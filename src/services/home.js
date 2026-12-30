import connectDB from '@/lib/mongodb';
import Test from '@/models/Test';
import Doctor from '@/models/Doctor';
import Package from '@/models/Package';
import Post from '@/models/Post';
import Discount from '@/models/Discount';
import Setting from '@/models/Setting';


const plain = (data) => JSON.parse(JSON.stringify(data));

export async function getHomeData() {
  await connectDB();

  const [
    popularTests,
    doctors,
    packages,
    posts,
    offer,
    testCount,
    doctorCount,
    setting,
  ] = await Promise.all([
    Test.find({ isPopular: true, isActive: true }).limit(4).lean(),
    Doctor.find({ featured: true, isActive: true }).limit(3).lean(),
    Package.find({ isActive: true }).sort({ popular: -1 }).limit(3).lean(),
    Post.find({ published: true }).sort({ createdAt: -1 }).limit(3).lean(),
    Discount.findOne({ isActive: true }).sort({ createdAt: -1 }).lean(),
    Test.countDocuments({ isActive: true }),
    Doctor.countDocuments({ isActive: true }),
    Setting.findOne({ key: 'homeStats' }).lean(),
  ]);

  const extra = setting?.value || {};

  const stats = [
    { label: 'Tests Available', value: `${testCount}+` },
    { label: 'Happy Patients', value: extra.patients || '0' },
    { label: 'Expert Doctors', value: `${doctorCount}+` },
    { label: 'Years of Trust', value: extra.years || '0' },
  ];

  return plain({ stats, popularTests, doctors, packages, posts, offer });
}