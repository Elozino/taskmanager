// env.d.ts
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      // Declare your environment variables and their types here
      MONGO_URI: string;
      CLIENT_URL: string;
      PORT: string;
      JWT_SECRET: string;
      ADMIN_INVITE_TOKEN: string;
    }
  }
}

// This is to ensure that the file is treated as a module.
export {};
