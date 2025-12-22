const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
// We need to define the schema here because we're running this as a standalone script
// and we can't easily import ES modules in a commonjs script without setup

const UserSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            default: "user",
        },
    },
    { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://admin:admin@cluster0.mongodb.net/dairyghar?retryWrites=true&w=majority";

async function seed() {
    if (!MONGODB_URI) {
        console.error("Please define the MONGODB_URI environment variable inside .env.local");
        process.exit(1);
    }

    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Connected to MongoDB");

        const email = "admin@dairyghar.com";
        const password = "admin";
        const hashedPassword = await bcrypt.hash(password, 10);

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            console.log("Admin user already exists");
            console.log(`Email: ${email}`);
            console.log(`Password: ${password}`);
        } else {
            await User.create({
                email,
                password: hashedPassword,
                role: "admin",
            });
            console.log("Admin user created successfully");
            console.log(`Email: ${email}`);
            console.log(`Password: ${password}`);
        }

        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
}

seed();
