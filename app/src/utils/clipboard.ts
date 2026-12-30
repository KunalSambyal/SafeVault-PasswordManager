import { requireOptionalNativeModule } from "expo";
import * as Clipboard from "expo-clipboard";

interface SensitiveClipboardNativeModule {
    setSensitiveStringAsync(secret: string): Promise<boolean>;
    clearClipboardAsync(): Promise<boolean>;
}

const SensitiveClipboard =
    requireOptionalNativeModule<SensitiveClipboardNativeModule>(
        "SensitiveClipboard",
    );

export async function copyToClipboard(text: string): Promise<void> {
    if (SensitiveClipboard?.setSensitiveStringAsync) {
        await SensitiveClipboard.setSensitiveStringAsync(text);
        return;
    }
    await Clipboard.setStringAsync(text);
}

export async function clearClipboard(): Promise<void> {
    if (SensitiveClipboard?.clearClipboardAsync) {
        await SensitiveClipboard.clearClipboardAsync();
        return;
    }
    await Clipboard.setStringAsync("");
}

export function isSensitiveClipboardSupported(): boolean {
    return !!SensitiveClipboard?.setSensitiveStringAsync;
}
