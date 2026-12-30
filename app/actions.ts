"use server";
import { appendFile } from "node:fs/promises";

export async function enquire(data: FormData) {
  const [name,email,project] = ["name","email","project"].map(key=>String(data.get(key)??"").trim());
  if (!name || name.length>100 || !/^\S+@\S+\.\S+$/.test(email) || email.length>254 || project.length>1500)
    return "Please check your name and email.";
  try {
    await appendFile("enquiries.ndjson", JSON.stringify({name,email,project,date:new Date()})+"\n");
    return "Thank you. Your enquiry has been recorded.";
  } catch {
    return "Unable to save your enquiry. Please try again.";
  }
}
