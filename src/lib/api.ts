import { site } from "./site";

export type RegisterParams = {
  firstName: string;
  lastName: string;
  email: string;
};

// Shape returned by POST /api/v1/users (Go struct fields, PascalCase).
export type RegisteredGuest = {
  ID: string;
  FirstName: string;
  LastName: string;
  Email: string;
  CreatedAt: string;
  QrCode: string;
};

export class ApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

export async function registerGuest(params: RegisterParams): Promise<RegisteredGuest> {
  let res: Response;
  try {
    res = await fetch(`${site.apiBaseUrl}/api/v1/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });
  } catch {
    throw new ApiError("We couldn't reach the server. Check your connection and try again.");
  }

  const body = await res.json().catch(() => null);

  if (!res.ok || body?.status !== "success" || !body?.data) {
    throw new ApiError(friendlyMessage(body?.message, res.status), res.status);
  }

  const guest = body.data as RegisteredGuest;
  return { ...guest, QrCode: secureUrl(guest.QrCode) };
}

function friendlyMessage(message: unknown, status: number): string {
  if (typeof message === "string" && message.trim()) {
    if (/already exists/i.test(message)) {
      return "This email is already on the guest list. Check your inbox for your entry pass.";
    }
    if (status < 500) return message;
  }
  return "Something went wrong on our side. Please try again in a moment.";
}

// The API returns http:// QR links; an https page would block or warn on those.
function secureUrl(url: string): string {
  if (typeof window !== "undefined" && window.location.protocol === "https:") {
    return url.replace(/^http:\/\//, "https://");
  }
  return url;
}
