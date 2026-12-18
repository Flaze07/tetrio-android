using System.Text.Json;
using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using Microsoft.Maui.Controls;
using TetrioMaui.Models;

namespace TetrioMaui.ViewModels;

public partial class GamePageViewModel : ObservableObject
{
    public WebView? WebViewControl { get; set; }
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

    [ObservableProperty]
    bool showButtons;

    public GamePageViewModel(AppConfig ac)
    {
        _ac = ac;
        ButtonsConfig = [.._ac.ButtonConfigs];
        ButtonsOpacity = [.. Enumerable.Repeat(0.7f, buttonsConfig.Count)];
        OnPropertyChanged(nameof(Buttons));
        ShowButtons = true;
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

        if (WebViewControl != null)
        {
            string keycode = ButtonsConfig[index].Keycode;
            if (!string.IsNullOrEmpty(keycode) && keycode != "empty")
            {
                string eventType = pressed ? "keydown" : "keyup";
                string keyEventInit = BuildKeyEventInitJson(keycode);
                string script = $$"""
                    (function() {
                      document.body.dispatchEvent(
                        new KeyboardEvent('{{eventType}}', {{keyEventInit}})
                      );
                    })();
                    true;
                    """;
                _ = WebViewControl.EvaluateJavaScriptAsync(script);
            }
        }
    }

    private static string BuildKeyEventInitJson(string keycode)
    {
        var (key, code, keyCode) = keycode switch
        {
            "ARROWLEFT" => ("ArrowLeft", "ArrowLeft", 37),
            "ARROWUP" => ("ArrowUp", "ArrowUp", 38),
            "ARROWRIGHT" => ("ArrowRight", "ArrowRight", 39),
            "ARROWDOWN" => ("ArrowDown", "ArrowDown", 40),
            "SPACE" => (" ", "Space", 32),
            "CONTROL" => ("Control", "ControlLeft", 17),
            "SHIFT" => ("Shift", "ShiftLeft", 16),
            "A" => ("a", "KeyA", 65),
            "ESCAPE" => ("Escape", "Escape", 27),
            "R" => ("r", "KeyR", 82),
            "T" => ("t", "KeyT", 84),
            _ => (keycode, keycode, 0)
        };

        return JsonSerializer.Serialize(new
        {
            key,
            code,
            keyCode,
            which = keyCode,
            bubbles = true,
            cancelable = true
        });
    }

    [RelayCommand]
    void ModifyButtonDisplay()
    {
        ShowButtons = !ShowButtons;
    }
}