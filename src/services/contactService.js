const API_URL = "/api/contact";

export async function sendContactForm(formData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      return "success";
    } else {
      return "error";
    }
  } catch (err) {
    console.error("Contact API error:", err.message);
    return "network";
  }
}
