using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Windows.Input;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.Maui.Controls;
using TetrioMaui.Models;

namespace TetrioMaui.ViewModels;

public partial class GamePageViewModel : ObservableObject
{
    private AppConfig _ac;

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(Buttons))]
    List<ButtonConfig> buttonsConfig = [];

    [ObservableProperty]
    [NotifyPropertyChangedFor(nameof(Buttons))]
    List<float> buttonsOpacity = [];

    public List<ButtonVisualState> Buttons =>
        ButtonsConfig
            .Zip(ButtonsOpacity, (config, opacity) => new ButtonVisualState
            {
                Config = config,
                Opacity = opacity
            })
            .ToList();

    public GamePageViewModel(AppConfig ac)
    {
        _ac = ac;
        ButtonsConfig = [.._ac.ButtonConfigs];
        ButtonsOpacity = [.. Enumerable.Repeat(0.7f, buttonsConfig.Count)];
        OnPropertyChanged(nameof(Buttons));
    }

    [RelayCommand]
    void OnMultiTouch(string s)
    {
    }

    [RelayCommand]
    void OnUpdateButton((int index, bool pressed) args)
    {
        int index = args.index;
        bool pressed = args.pressed;
        ButtonsOpacity[index] = pressed ? 0.2f : 0.7f;
        OnPropertyChanged(nameof(Buttons));
    }
}