export interface CredentialDraft {
    identity: string;
    label: string;
    password: string;
}

let currentDraft: CredentialDraft | null = null;

export function getCredentialDraft(): CredentialDraft | null {
    return currentDraft;
}

export function setCredentialDraft(draft: CredentialDraft): void {
    currentDraft = draft;
}

export function clearCredentialDraft(): void {
    currentDraft = null;
}
