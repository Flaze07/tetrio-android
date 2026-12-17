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
using System.Collections.ObjectModel;

namespace TetrioMaui.ViewModels;

public partial class ButtonConfigPageViewModel : ObservableObject
{
    private ILogger<ButtonConfigPageViewModel> _logger;
    private AppConfig _ac;
    private ButtonConfigConverter _jsonConverter;
    private IToastService _toastService;
    private IDialogService _dialogService;
    private string chosenId = "";

    public ObservableCollection<string> ActionOptions { get; } = new()
    {
        "empty",
        "moveLeft",
        "moveRight",
        "softDrop",
        "hardDrop",
        "rotateCCW",
        "rotateCW",
        "rotate180",
        "hold",
        "exit",
        "retry",
        "chat",
        "undo",
        "hide",
        "sendchat",
        "options"
    };

    [ObservableProperty]
    List<ButtonConfig> localButtonConfigs = [];

    [ObservableProperty]
    bool showIndividualOptions;

    [ObservableProperty]
    string currentAction = "empty";
    [ObservableProperty]
    bool currentIsTap;

    public ButtonConfigPageViewModel(
        ILogger<ButtonConfigPageViewModel> logger, 
        AppConfig appConfig, 
        ButtonConfigConverter jsonConverter, 
        IToastService toastService,
        IDialogService dialogService
    ) {
        _logger = logger;
        _ac = appConfig;
        localButtonConfigs = [.._ac.ButtonConfigs];
        _jsonConverter = jsonConverter;
        _toastService = toastService;
        _dialogService = dialogService; 
    }

    [RelayCommand]
    void SelectButton(string id)
    {
        chosenId = id;
        ShowIndividualOptions = true;
        var temp = LocalButtonConfigs.Find(e => e.Id == id);
        if (temp is null)
        {
            return;
        }
        CurrentAction = temp.ActionName;
        CurrentIsTap = temp.TapTrigger;
    }

    partial void OnCurrentActionChanged(string value)
    {
        if (string.IsNullOrEmpty(chosenId)) return;
        ButtonConfig? temp = LocalButtonConfigs.Find(e => e.Id == chosenId);
        if (temp is not null)
        {
            temp.Keycode = GetKeycodeFromAction(value);
        }
    }

    private static string GetKeycodeFromAction(string? action) => action switch
    {
        "moveLeft" => "ARROWLEFT",
        "moveRight" => "ARROWRIGHT",
        "softDrop" => "ARROWDOWN",
        "hardDrop" => "SPACE",
        "rotateCCW" => "CONTROL",
        "rotateCW" => "ARROWUP",
        "rotate180" => "A",
        "hold" => "SHIFT",
        "exit" => "ESCAPE",
        "retry" => "R",
        "chat" => "T",
        "undo" => "UNDO",
        "hide" => "HIDE",
        "sendchat" => "SENDCHAT",
        "options" => "OPTIONS",
        _ => "empty",
    };

    [RelayCommand]
    void UpdateButtonPosition((string index, double x, double y) update)
    {
        var (index, x, y) = update;
        for (int i = 0; i < LocalButtonConfigs.Count; ++i)
        {
            ButtonConfig temp = LocalButtonConfigs[i];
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
        foreach(ButtonConfig btn in LocalButtonConfigs)
        {
            temp.Add(ButtonConfigJson.FromButtonConfig(btn));
        }
        string convertedConfig = _jsonConverter.ButtonConfigsToJson(temp);
        Preferences.Set("ButtonConfig", convertedConfig);
        _toastService.ShowToast("Saved Button");
        _ac.ButtonConfigs= [..LocalButtonConfigs];
    }
    
    [RelayCommand]
    async Task ResetButton()
    {
        bool answer = await _dialogService.ShowAlert("Reset Button", "Are you sure you want to reset the button", "Yes", "No");
        if (!answer)
        {
            return;
        }
        var (defaultButtonConfig, succeed) = _jsonConverter.JsonToButtonConfigs(_ac.DefaultJson);
        if (!succeed)
        {
            return;
        }
        LocalButtonConfigs = defaultButtonConfig;
    }

    [RelayCommand]
    void ModifyTapTrigger()
    {
        CurrentIsTap = !CurrentIsTap;
        ButtonConfig? temp = LocalButtonConfigs.Find(e => e.Id == chosenId);
        temp?.TapTrigger = CurrentIsTap;
    }
}