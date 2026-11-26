import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, unique: true, trim: true },
  author: { type: String, required: true, trim: true },
  publishedYear: { type: Number, required: true },
  genre: {
    enum: [
      "Fantasy",
      "Science",
      "Mystery",
      "Romance",
      "Horror",
      "Fiction",
      "Literary",
    ],
    type: String,
  },
  language: {
    type: String,
    trim: true,
    required: true,
  },
  country: {
    type: String,
    trim: true,
  },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  summary: { type: String, trim: true },
  coverImageUrl: { type: String, trim: true },
});
const bookModel = mongoose.model("bookModel", bookSchema);
export default bookModel;
