'use server'

import { signIn } from "@/lib/auth"

type loginType = "google" | "github"

export async function handleRegister(provider: loginType){
    await signIn(provider, { redirectTo: '/dashboard'})
}