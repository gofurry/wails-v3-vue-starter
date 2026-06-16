package services

import (
	"starter/internal/services/appservice"

	"github.com/wailsapp/wails/v3/pkg/application"
)

func New() []application.Service {
	return []application.Service{
		application.NewService(appservice.New()),
	}
}
