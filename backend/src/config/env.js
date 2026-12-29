import dotenv from 'dotenv' ;
dotenv.config() ;



const requiredEnvVars = ['MONGODB_URL', 'JWT_SECRET', 'ENCRYPTION_KEY', 'GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET'];
requiredEnvVars.forEach((envVar) => {
  if (!process.env[envVar]) {
    console.warn(`[WARNING] Missing required environment variable: ${envVar}`);
  }
});
const renderExternalUrl = process.env.RENDER_EXTERNAL_URL?.replace(/\/$/, "");

export const env = {
    PORT: process.env.PORT || 3000,
    AUTHOR_NAME: process.env.AUTHOR_NAME || 'Developer',
    MONGODB_URL: process.env.MONGODB_URL,
    JWT_SECRET: process.env.JWT_SECRET,
    ENCRYPTION_KEY: process.env.ENCRYPTION_KEY,
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_CALLBACK_URL:
        process.env.GOOGLE_CALLBACK_URL ||
        (renderExternalUrl
            ? `${renderExternalUrl}/api/auth/google/callback`
            : "http://localhost:3000/api/auth/google/callback"),
    FRONTEND_URL:
        process.env.FRONTEND_URL ||
        (renderExternalUrl ? "https://uber-clone1-six.vercel.app" : "http://localhost:5173")
};
