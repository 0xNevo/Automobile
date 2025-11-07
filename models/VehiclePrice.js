import mongoose from 'mongoose';

/**
 * VehiclePrice Mongoose Model
 * Stores price information for vehicles in different cities
 */

const VehiclePriceSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    ex_showroom: {
      type: Number,
      required: true,
      min: 0,
    },
    rto: {
      type: Number,
      required: true,
      min: 0,
    },
    insurance: {
      type: Number,
      required: true,
      min: 0,
    },
    total_price: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient queries by slug and city
VehiclePriceSchema.index({ slug: 1, city: 1 }, { unique: true });

// Prevent model re-compilation during hot reloads
const VehiclePrice =
  mongoose.models.VehiclePrice ||
  mongoose.model('VehiclePrice', VehiclePriceSchema);

export default VehiclePrice;

