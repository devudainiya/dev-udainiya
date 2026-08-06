import { useInstallPrompt } from "../hooks/useInstallPrompt";
import { TranslationSchema } from "../data/translations";

interface GetAppProps {
  t: TranslationSchema;
}

export default function GetApp({}: GetAppProps) {
  const install = useInstallPrompt();

  let mainAction = null;
  if (install.isInstalled) {
    mainAction = (
      <p className="font-mono text-sm text-brand-muted-gold uppercase tracking-widest">
        Already installed on this device
      </p>
    );
  } else if (install.canPromptInstall) {
    mainAction = (
      <button
        onClick={install.promptInstall}
        className="px-8 py-3 bg-brand-gold text-brand-bg hover:bg-brand-gold/90 transition-colors text-sm font-mono uppercase tracking-widest"
      >
        Install App
      </button>
    );
  } else if (install.isIOS) {
    mainAction = (
      <div className="max-w-md mx-auto text-left space-y-3 font-sans text-sm text-brand-text-secondary bg-brand-card border border-brand-gold/20 rounded-lg p-6">
        <p className="font-serif text-brand-gold text-base">On iPhone or iPad:</p>
        <p>1. Tap the Share icon in Safari's toolbar.</p>
        <p>2. Scroll down and tap "Add to Home Screen."</p>
        <p>3. Tap "Add" — the app icon appears on your home screen.</p>
      </div>
    );
  } else {
  mainAction = (
    <p className="font-sans text-sm text-brand-text-secondary max-w-md mx-auto">
      Don't see an install button? Check for an install icon in your browser's address bar, or your browser's menu for "Install app" — this may already be installed on this device.
    </p>
  );
}

  return (
    <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-8">
      <div>
        <span className="text-[10px] font-mono uppercase tracking-widest text-brand-muted-gold">
          Windows · macOS · Linux · Android · iOS
        </span>
        <h1 className="mt-3 font-serif text-3xl md:text-4xl font-bold text-brand-gold">
          Get the App
        </h1>
        <div className="w-16 h-px bg-brand-gold/40 mx-auto mt-6" />
        <p className="mt-8 font-sans text-sm md:text-base text-brand-text-secondary leading-relaxed">
          Install this site as an app on any device — no app store, no account, free. It opens in its own window, works offline, and stays up to date automatically.
        </p>
      </div>
      {mainAction}
    </div>
  );
}