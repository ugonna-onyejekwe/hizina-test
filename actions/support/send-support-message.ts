"use server";

type Payload = {
  title: string;
  name: string;
  email: string;
  country: string;
  username: string;
  message: string;
};

type Success = {
  ok: true;
  successMessage: string;
};

type ErrorResponse = {
  ok: false;
  error: string;
};

type Response = ErrorResponse | Success;

export const sendSupportMessage = async (
  payload: Payload,
): Promise<Response> => {
  const BASE_URL = process.env.UPLOAD_BASE_URL;

  if (!BASE_URL) {
    return {
      ok: false,
      error: "Support service is not configured.",
    };
  }

  try {
    const response = await fetch(`${BASE_URL}/api/contact/us`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        webid: "hizina-webapp-web-v1",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        ok: false,
        error:
          data?.error ||
          data?.message ||
          "We couldn't send your support request. Please try again.",
      };
    }

    return {
      ok: true,
      successMessage: data?.message,
    };
  } catch (error) {
    console.error("sendSupportMessage error:", error);

    return {
      ok: false,
      error:
        "We couldn't connect to the support service. Please try again later.",
    };
  }
};
