import mongoose from 'mongoose'

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Enter your name.'],
      trim: true,
      minlength: [2, 'Your name must be at least 2 characters.'],
      maxlength: [100, 'Your name must be 100 characters or less.'],
    },
    email: {
      type: String,
      required: [true, 'Enter your email address.'],
      unique: true,
      trim: true,
      lowercase: true,
      maxlength: [254, 'Your email address is too long.'],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address.'],
    },
    passwordHash: {
      type: String,
      required: [true, 'A password hash is required.'],
      select: false,
    },
  },
  { timestamps: true, versionKey: false },
)

userSchema.set('toJSON', {
  transform(_document, returnedObject) {
    delete returnedObject.passwordHash
    delete returnedObject.password
    return returnedObject
  },
})

export default mongoose.model('User', userSchema)
