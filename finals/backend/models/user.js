const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const userSchema = new Schema({
  // 🔹 New required identity fields
  firstName:   { type: String, required: true, trim: true },
  lastName:    { type: String, required: true, trim: true },
  mobileNumber:{ type: String, required: true, trim: true },

  // 🔹 Legacy field (kept so existing code using `user.name` still works)
  // You can make this optional and auto-fill it from firstName + lastName.
  name:        { type: String, trim: true },

  email:       { type: String, required: true, unique: true, trim: true },
  password:    { type: String, required: true, minlength: 6 },
  image: {
    type: String,
    default:
      "https://img.freepik.com/free-vector/user-circles-set_78370-4704.jpg?semt=ais_incoming&w=740&q=80"
  },
  places: [{ type: Schema.Types.ObjectId, ref: "Place" }]
});

// 🔹 Ensure `name` is populated for any new/updated user
userSchema.pre("save", function (next) {
  if (!this.name && this.firstName && this.lastName) {
    this.name = `${this.firstName} ${this.lastName}`;
  }
  next();
});

module.exports = mongoose.model("User", userSchema);
