package appservice

import "starter/internal/config"

type AppService struct{}

func New() *AppService {
	return &AppService{}
}

func (s *AppService) GetInfo() config.AppInfo {
	return config.Info()
}

func (s *AppService) Ping() string {
	return "ok"
}
