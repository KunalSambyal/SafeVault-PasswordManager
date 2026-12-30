import { requireOptionalNativeModule } from "expo";
import * as Clipboard from "expo-clipboard";

interface SensitiveClipboardNativeModule {
    setSensitiveStringAsync(secret: string): Promise<boolean>;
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
