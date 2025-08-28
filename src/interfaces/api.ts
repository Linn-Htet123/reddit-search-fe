export interface Response<T = undefined> {
   status: number;
   statusCode: number;
   data: T;
   error: ErrorResponse;
}

export interface ErrorResponse {
   message: string;
   error: string;
   statusCode: number;
}

export interface TokenResponse {
   accessToken: string;
   refreshToken: string;
}

export interface MessageResponse {
   message: string;
}
export interface AuthUser {
   id: number;
   username: string;
   email: string;
   isEmailVerified: boolean;
   isBanned: boolean;
   hasCompletedOnboarding: boolean;
}
