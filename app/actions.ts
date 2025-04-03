"use server";

// Update the processGreeting function to handle undefined prevState
export async function processGreeting(
  prevState: { message: string } | undefined,
  formData: FormData
) {
  try {
    const name = formData.get("name") as string;

    if (!name || name.trim() === "") {
      return { message: "Please enter your name" };
    }

    // Simulate a delay to demonstrate loading state
    await new Promise((resolve) => setTimeout(resolve, 500));

    return { message: `Hello ${name}!` };
  } catch (error) {
    if(!error)
    return { message: "An error occurred. Please try again." };
  }
}
