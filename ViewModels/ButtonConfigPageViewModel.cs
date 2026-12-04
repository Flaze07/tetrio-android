using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Windows.Input;
using Microsoft.Maui.Controls;
using CommunityToolkit.Mvvm.Input;
using CommunityToolkit.Mvvm.ComponentModel;
using Microsoft.Extensions.Logging;
using TetrioMaui.Models;

namespace TetrioMaui.ViewModels;

public partial class ButtonConfigPageViewModel : ObservableObject
{
    private ILogger<ButtonConfigPageViewModel> _logger;
    private AppConfig _appConfig;
    
    [ObservableProperty]
    List<ButtonConfig> localButtonConfigs = 
        [
            new ButtonConfig
            {
                X = 200,
                Y = 200,
                Width = 100,
                Height = 100,
                Color = Colors.Red,
                IsTap = true,
            },
            new ButtonConfig
            {
                X = 350,
                Y = 200,
                Width = 100,
                Height = 100,
                Color = Colors.Blue,
                IsTap = false,
            },
        ];
    

    public ButtonConfigPageViewModel(ILogger<ButtonConfigPageViewModel> logger, AppConfig appConfig)
    {
        _logger = logger;
        _appConfig = appConfig;
    }

    [RelayCommand]
    void DisplayAppConfig()
    {
        _logger.LogInformation($"THESE ARE THE VALUES {string.Join(", ", _appConfig.ButtonConfigs)}");
    }

    [RelayCommand]
    void UpdateButtonPosition((int index, double x, double y) update)
    {
        var (index, x, y) = update;
        _logger.LogInformation($"{index} PRESSED");
        LocalButtonConfigs[index].X = (float) x - (LocalButtonConfigs[index].Width / 2);
        LocalButtonConfigs[index].Y = (float) y - (LocalButtonConfigs[index].Height / 2);;
    }
    
}