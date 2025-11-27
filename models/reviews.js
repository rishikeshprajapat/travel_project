const mongoose = require("mongoose");
const { type } = require("os");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
  comment: {               // ✅ singular & consistent with your Joi schema
    type: String,
    required: true
  },
  rating: {                // ✅ correct field type and validation
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now      // ✅ don't call the function (pass reference)
  },
  author:{
    type:Schema.Types.ObjectId,
    ref:"User",
  }
});

module.exports = mongoose.model("Review", reviewSchema);
