import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, required: true },
    images: [{ type: String }],
    description: { type: String, default: "" },
    category: {
      type: String,
      enum: ["running", "lifestyle", "basketball"],
      default: "lifestyle",
    },
    sizes: [{ type: String }],
    colors: [{ type: String }],
    stock: { type: Number, default: 24 },
    rating: { type: Number, default: 4.5 },
    reviewCount: { type: Number, default: 0 },
    fitNote: { type: String, default: "" },
    legacyId: { type: Number },
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

export default Product;
