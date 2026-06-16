package app

import (
	"embed"
	"log/slog"
	"time"

	"starter/internal/config"
	"starter/internal/services"

	"github.com/wailsapp/wails/v3/pkg/application"
)

const (
	mainWindowName = "main"
	mainWindowURL  = "/"

	// Starter window size. Use logical pixels; Wails handles DPI scaling.
	windowWidth     = 1180
	windowHeight    = 760
	windowMinWidth  = 960
	windowMinHeight = 620

	// Server mode is used only when building with the "server" build tag.
	serverHost = "localhost"
	serverPort = 8080
)

func Run(assets embed.FS) error {
	instance := application.New(applicationOptions(assets))

	instance.Window.NewWithOptions(windowOptions())

	return instance.Run()
}

func applicationOptions(assets embed.FS) application.Options {
	logger := slog.Default()

	return application.Options{
		// Name and Description are used by Wails metadata, default dialogs, and platform integration.
		Name:        config.AppName,
		Description: config.AppDescription,

		// Icon is used by the default about box. Platform package icons are configured under build/.
		Icon: nil,

		// Services are the Go APIs exposed to the frontend through generated bindings.
		Services: services.New(),

		// Assets serve frontend/dist in production and are bypassed by the dev server in dev mode.
		Assets: application.AssetOptions{
			Handler:        application.AssetFileServerFS(assets),
			Middleware:     nil,
			DisableLogging: false,
		},

		// Flags are available to frontend runtime consumers. Keep only stable starter metadata here.
		Flags: map[string]any{
			"appName":    config.AppName,
			"appVersion": config.AppVersion,
		},

		// Logger and LogLevel control Wails framework logs, not business logs.
		Logger:   logger,
		LogLevel: slog.LevelInfo,

		// Platform application options. Window-specific options are configured in windowOptions().
		Mac:     macApplicationOptions(),
		Windows: windowsApplicationOptions(),
		Linux:   linuxApplicationOptions(),

		// Server mode options apply when building/running with the "server" build tag.
		Server: serverOptions(),

		// Keep the default OS signal handling. Set true only if the app owns signal handling itself.
		DisableDefaultSignalHandler: false,

		// ShouldQuit can be used to block app exit when there is unsaved work.
		ShouldQuit: func() bool {
			return true
		},

		// Shutdown hooks are a good place to close databases, flush logs, or stop workers.
		OnShutdown: func() {
			logger.Info("application shutting down")
		},
		PostShutdown: func() {
			logger.Info("application stopped")
		},

		// Panic/warning/error hooks keep framework-level failures visible during starter development.
		PanicHandler: func(details *application.PanicDetails) {
			logger.Error("application panic", "details", details)
		},
		WarningHandler: func(message string) {
			logger.Warn(message)
		},
		ErrorHandler: func(err error) {
			logger.Error("application error", "error", err)
		},

		// Advanced extension points. Leave nil until the app has a concrete need for them.
		MarshalError:      nil,
		BindAliases:       nil,
		KeyBindings:       nil,
		RawMessageHandler: nil,
		FileAssociations:  nil,
		SingleInstance:    nil,
		Transport:         nil,
	}
}

func windowOptions() application.WebviewWindowOptions {
	return application.WebviewWindowOptions{
		// Identity.
		Name:  mainWindowName,
		Title: config.AppName,

		// Size and position.
		Width:           windowWidth,
		Height:          windowHeight,
		MinWidth:        windowMinWidth,
		MinHeight:       windowMinHeight,
		MaxWidth:        0,
		MaxHeight:       0,
		InitialPosition: application.WindowCentered,
		X:               0,
		Y:               0,
		Screen:          nil,

		// Initial state.
		StartState:  application.WindowStateNormal,
		Hidden:      false,
		AlwaysOnTop: false,

		// Loaded content. Use URL for the Vue app; HTML/JS/CSS are for special embedded pages.
		URL:  mainWindowURL,
		HTML: "",
		JS:   "",
		CSS:  "",

		// Appearance.
		BackgroundType:   application.BackgroundTypeSolid,
		BackgroundColour: application.NewRGB(246, 247, 244),
		Frameless:        false,
		DisableResize:    false,

		// WebView behavior.
		Zoom:                       1.0,
		ZoomControlEnabled:         true,
		EnableFileDrop:             false,
		DevToolsEnabled:            true,
		OpenInspectorOnStartup:     false,
		DefaultContextMenuDisabled: false,

		// Keep browser capability requests on the platform default unless the app explicitly needs them.
		Permissions: map[application.PermissionType]application.Permission{
			application.PermissionMicrophone:    application.PermissionDefault,
			application.PermissionCamera:        application.PermissionDefault,
			application.PermissionGeolocation:   application.PermissionDefault,
			application.PermissionNotifications: application.PermissionDefault,
			application.PermissionClipboardRead: application.PermissionDefault,
		},

		// Window controls and transient-window behavior.
		MinimiseButtonState:      application.ButtonEnabled,
		MaximiseButtonState:      application.ButtonEnabled,
		CloseButtonState:         application.ButtonEnabled,
		FullscreenButtonState:    application.ButtonEnabled,
		IgnoreMouseEvents:        false,
		ContentProtectionEnabled: false,
		HideOnFocusLost:          false,
		HideOnEscape:             false,
		UseApplicationMenu:       false,
		AllowSimpleEventEmit:     false,
		KeyBindings:              nil,

		// Platform window options.
		Mac: application.MacWindow{
			InvisibleTitleBarHeight:         50,
			Backdrop:                        application.MacBackdropTranslucent,
			TitleBar:                        application.MacTitleBarHiddenInset,
			Appearance:                      application.DefaultAppearance,
			DisableShadow:                   false,
			EnableFraudulentWebsiteWarnings: true,
			WindowLevel:                     application.MacWindowLevelNormal,
			CollectionBehavior:              application.MacWindowCollectionBehaviorManaged,
			DisableEscapeExitsFullscreen:    false,
		},
		Windows: application.WindowsWindow{
			BackdropType:            application.Auto,
			DisableIcon:             false,
			Theme:                   application.SystemDefault,
			CustomTheme:             application.ThemeSettings{},
			HiddenOnTaskbar:         false,
			EnableSwipeGestures:     false,
			Permissions:             nil,
			GeneralAutofillEnabled:  false,
			PasswordAutosaveEnabled: false,
		},
		Linux: application.LinuxWindow{
			Icon:                    nil,
			WindowIsTranslucent:     false,
			WebviewGpuPolicy:        application.WebviewGpuPolicyOnDemand,
			WindowDidMoveDebounceMS: 0,
			Menu:                    nil,
			MenuStyle:               application.LinuxMenuStyleMenuBar,
		},
	}
}

func macApplicationOptions() application.MacOptions {
	return application.MacOptions{
		// Regular keeps the app visible in Dock and app switcher.
		ActivationPolicy: application.ActivationPolicyRegular,
		// Common desktop-app behavior: quit when the final window closes.
		ApplicationShouldTerminateAfterLastWindowClosed: true,
	}
}

func windowsApplicationOptions() application.WindowsOptions {
	return application.WindowsOptions{
		// Window class name for all Wails windows.
		WndClass: "WailsVueStarterWindow",
		// Keep empty to use the default WebView2 user data directory.
		WebviewUserDataPath: "",
		// Keep empty to use the system WebView2 runtime.
		WebviewBrowserPath: "",
		// Common desktop-app behavior: quit when the final window closes.
		DisableQuitOnLastWindowClosed: false,
		// Browser flags apply to all WebView2 windows. Add flags only when debugging or enabling a feature.
		EnabledFeatures:       nil,
		DisabledFeatures:      nil,
		AdditionalBrowserArgs: nil,
		WndProcInterceptor:    nil,
	}
}

func linuxApplicationOptions() application.LinuxOptions {
	return application.LinuxOptions{
		// Used by GTK/window managers for grouping and desktop integration.
		ProgramName: "wails-vue-starter",
		// Common desktop-app behavior: quit when the final window closes.
		DisableQuitOnLastWindowClosed: false,
	}
}

func serverOptions() application.ServerOptions {
	return application.ServerOptions{
		Host:            serverHost,
		Port:            serverPort,
		ReadTimeout:     30 * time.Second,
		WriteTimeout:    30 * time.Second,
		IdleTimeout:     120 * time.Second,
		ShutdownTimeout: 30 * time.Second,
		TLS:             nil,
	}
}
