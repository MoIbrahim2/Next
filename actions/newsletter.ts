"use server";

import { newsletterSchema } from "@/lib/validations";

export async function subscribeToNewsletter(prevState: any, formData: FormData) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;

  const result = newsletterSchema.safeParse({ name, email });

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors,
      message: "Please fix the errors in the form.",
    };
  }

  // Simulate saving to a database
  console.log(`Subscribed: ${result.data.name} <${result.data.email}>`);

  return {
    success: true,
    message: "Thank you for subscribing!",
  };
}
