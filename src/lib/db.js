import mongoose from 'mongoose';

let promise;
export default function connectDB() {
  promise ??= mongoose.connect(process.env.MONGODB_URI).catch((e) => { promise = undefined; throw e; });
  return promise;
}
