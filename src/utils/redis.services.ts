export const userPrefix = (userId:string)=> `users:${userId}:otp`



export const confirmEmailKey = (userId:string)=> `${userPrefix(userId)}:confirmEmail`
export const resendOtpKey = (userId:string)=> `${userPrefix(userId)}:resend`
export const attemptsKey = (userId:string) => `${userPrefix(userId)}:attempts`
export const attemptsBlockKey = (userId:string)=> `${userPrefix(userId)}:block`
export const attemptsBlockCountKey = (userId:string)=> `${userPrefix(userId)}:blockCount`




export const userSessionJwtIdPrefixKey = (userId:string)=>{
    return `users:${userId}:session`
} 



export const userSessionJwtIdKey = (userId:string, jwtid:string)=>{
    return ` ${userSessionJwtIdPrefixKey(userId)}:jwtid`
}