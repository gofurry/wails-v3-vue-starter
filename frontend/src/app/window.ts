import { Window as RuntimeWindow } from "@wailsio/runtime";

type WailsGlobal = typeof globalThis & {
  window?: Window & {
    _wails?: {
      setResizable?: (resizable: boolean) => void;
    };
  };
};

function syncResizableFlag() {
  const runtime = (globalThis as WailsGlobal).window?._wails;
  runtime?.setResizable?.(true);
}

export function initialiseWindowRuntime() {
  syncResizableFlag();

  requestAnimationFrame(syncResizableFlag);
  window.setTimeout(syncResizableFlag, 100);
  window.setTimeout(syncResizableFlag, 500);

  void RuntimeWindow.SetResizable(true).catch(() => {
    syncResizableFlag();
  });
}
