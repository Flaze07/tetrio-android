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
    private AppConfig _ac;
    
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

    public ButtonConfigPageViewModel(ILogger<ButtonConfigPageViewModel> logger, AppConfig appConfig)
    {
        _logger = logger;
        _ac = appConfig;
        localButtonConfigs = [.._ac.ButtonConfigs];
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

            temp.X = (float) x - (temp.Width / 2);
            temp.Y = (float) y - (temp.Height / 2);
            break;
        }
    }
    
}