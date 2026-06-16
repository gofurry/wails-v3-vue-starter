package config

const (
	AppName        = "Wails Vue Starter"
	AppDescription = "A Wails v3 starter application"
	AppVersion     = "0.1.0"
)

type AppInfo struct {
	Name        string `json:"name"`
	Description string `json:"description"`
	Version     string `json:"version"`
}

func Info() AppInfo {
	return AppInfo{
		Name:        AppName,
		Description: AppDescription,
		Version:     AppVersion,
	}
}
