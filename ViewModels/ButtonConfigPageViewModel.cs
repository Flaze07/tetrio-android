using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Windows.Input;
using Microsoft.Maui.Controls;
using CommunityToolkit.Mvvm.Input;
using CommunityToolkit.Mvvm.ComponentModel;
using Microsoft.Extensions.Logging;
using TetrioMaui.Models;
using TetrioMaui.Utilities;
using TetrioMaui.Services;

namespace TetrioMaui.ViewModels;

public partial class ButtonConfigPageViewModel : ObservableObject
{
    private ILogger<ButtonConfigPageViewModel> _logger;
    private AppConfig _ac;
    private ButtonConfigConverter _jsonConverter;
    private IToastService _toastService;

    [ObservableProperty]
    List<ButtonConfig> localButtonConfigs = 
        [
            new ButtonConfig
            {
                Id = "20",
                Keycode = "",
                X = 200,
                Y = 200,
                Width = 100,
                Height = 100,
                Color = Colors.Red,
                IsTap = true,
            },
            new ButtonConfig
            {
                Id = "30",
                Keycode = "",
                X = 350,
                Y = 200,
                Width = 100,
                Height = 100,
                Color = Colors.Blue,
                IsTap = false,
            },
        ];

    public ButtonConfigPageViewModel(
        ILogger<ButtonConfigPageViewModel> logger, 
        AppConfig appConfig, 
        ButtonConfigConverter jsonConverter, 
        IToastService toastService
    ) {
        _logger = logger;
        _ac = appConfig;
        localButtonConfigs = [.._ac.ButtonConfigs];
        _jsonConverter = jsonConverter;
        _toastService = toastService;
        
    }

    [RelayCommand]
    void UpdateButtonPosition((string index, double x, double y) update)
    {
        var (index, x, y) = update;
        for (int i = 0; i < LocalButtonConfigs.Count; ++i)
        {
            var temp = LocalButtonConfigs[i];
            if (temp.Id != index)
            {
                continue;
            }

            temp.X = (float) x;
            temp.Y = (float) y;
            break;
        }
    }
    
    [RelayCommand]
    void SaveButtonPosition()
    {
        List<ButtonConfigJson> temp = new();
        foreach(var btn in LocalButtonConfigs)
        {
            temp.Add(ButtonConfigJson.FromButtonConfig(btn));
        }
        string convertedConfig = _jsonConverter.ButtonConfigsToJson(temp);
        Preferences.Set("ButtonConfig", convertedConfig);
        _toastService.ShowToast("Saved Button");
    }
    
}