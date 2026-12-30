package expo.modules.sensitiveclipboard

import android.content.ClipData
import android.content.ClipDescription
import android.content.ClipboardManager
import android.content.Context
import android.os.Build
import android.os.PersistableBundle
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class SensitiveClipboardModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("SensitiveClipboard")

    AsyncFunction("setSensitiveStringAsync") { secret: String ->
      val clip = ClipData.newPlainText("password", secret).apply {
        description.extras = PersistableBundle().apply {
          putBoolean(
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
              ClipDescription.EXTRA_IS_SENSITIVE
            } else {
              "android.content.extra.IS_SENSITIVE"
            },
            true
          )
        }
      }
      clipboardManager.setPrimaryClip(clip)
      return@AsyncFunction true
    }

    AsyncFunction("clearClipboardAsync") {
      if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
        clipboardManager.clearPrimaryClip()
      } else {
        clipboardManager.setPrimaryClip(ClipData.newPlainText("", ""))
      }
      return@AsyncFunction true
    }
  }

  private val context: Context
    get() = requireNotNull(appContext.reactContext) {
      "React Application Context is null"
    }

  private val clipboardManager: ClipboardManager
    get() = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
      ?: throw IllegalStateException("ClipboardManager service is unavailable")
}
