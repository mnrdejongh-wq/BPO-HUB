import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { User } from '../models/User'; // Assuming you have a User model

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Registration function
export const register = async (username, password) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashedPassword });
    await user.save();
    return user;
};

// Login function
export const login = async (username, password) => {
    const user = await User.findOne({ username });
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user._id }, JWT_SECRET);
        return { token, user };
    }
    throw new Error('Invalid credentials');
};

// Password reset function
export const resetPassword = async (username, newPassword) => {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await User.updateOne({ username }, { password: hashedPassword });
};

// Two-factor authentication function
export const enableTwoFactorAuth = async (username, secret) => {
    // Logic to enable 2FA (e.g., store the secret in the user record)
};

export const verifyTwoFactorAuth = async (username, token) => {
    // Logic to verify the token
};

export default { register, login, resetPassword, enableTwoFactorAuth, verifyTwoFactorAuth };