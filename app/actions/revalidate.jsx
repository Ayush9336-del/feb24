"use server"

import { revalidateTag } from "next/cache"

export async function revalidateUsers() {
  revalidateTag("users")  
  console.log("Users cache cleared")
} 