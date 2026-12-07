
const path = require('path')

require('dotenv').config({
  path: path.resolve(__dirname, '../../.env'),
})

const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const connectDB = require('../config/db')
const Admin = require('../models/Admin')

const seedAdmin = async () => {
  try {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
    const password = process.env.ADMIN_PASSWORD

    if (!email || !password) {
      throw new Error(
        'Please configure ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env'
      )
    }

    if (password.length < 12) {
      throw new Error(
        'Admin password must contain at least 12 characters.'
      )
    }

    await connectDB()

    const hashedPassword = await bcrypt.hash(password, 12)

    await Admin.findOneAndUpdate(
      { email },
      {
        $set: {
          email,
          password: hashedPassword,
        },
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
      }
    )

    console.log('Admin account created or updated successfully.')
    console.log(`Admin email: ${email}`)
  } catch (error) {
    console.error('Admin setup failed:', error.message)
    process.exitCode = 1
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect()
    }
  }
}

seedAdmin()
