export type UserCreationSource = "app" | "guest_invite" | "api" | "legacy";

export interface UserCreationSourceInfo {
  label: string;
  /** True when the account was created outside Edara's own screens. */
  outsideApp: boolean;
  description: string;
}

export function describeUserCreationSource(source: string | null | undefined): UserCreationSourceInfo {
  switch (source) {
    case "app":
      return { label: "From the APP", outsideApp: false, description: "Created by an administrator in Edara User Setup." };
    case "guest_invite":
      return { label: "From the APP (guest invitation)", outsideApp: false, description: "Created when a project guest accepted an Edara invitation." };
    case "legacy":
      return { label: "Not recorded", outsideApp: false, description: "Created before the creation log started, so the creator and IP address were not saved." };
    default:
      return { label: "From the API (outside the app)", outsideApp: true, description: "Created by a direct call to the backend, not through any Edara screen." };
  }
}
