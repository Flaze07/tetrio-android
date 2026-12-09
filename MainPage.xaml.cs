using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Microsoft.Maui.Storage;
using System.Text.Json;
using TetrioMaui.Converter;
using TetrioMaui.Models;
using TetrioMaui.Utilities;
using TetrioMaui.ViewModels;

namespace TetrioMaui;

public partial class MainPage : ContentPage
{
    private MainViewModel _vm;
    private AppConfig _ac;
    private ButtonConfigConverter _jsonConverter;
    private bool _isLoaded;
    private ILogger<MainPage> _logger;
    public MainPage(MainViewModel vm, AppConfig ac, ButtonConfigConverter jsonConverter, ILogger<MainPage> logger)
    {
        InitializeComponent();
        BindingContext = vm;
        _vm = vm;
        _ac = ac;
        _jsonConverter = jsonConverter;
        _logger = logger;
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();
        if (_isLoaded) return;
        _isLoaded = true;

        if (Preferences.ContainsKey("ButtonConfig") == false)
        {

            var (config, succeed) = _jsonConverter.JsonToButtonConfigs(_ac.DefaultJson);

            if (!succeed)
            {
                return;
            }

            if (config.Count <= 0)
            {
                return;
            }
            
            _ac.ButtonConfigs = config;
        }
        else
        {
            string buttonConfig = Preferences.Get("ButtonConfig", "");
            _logger.LogInformation(buttonConfig);
            var (config, succeed) = _jsonConverter.JsonToButtonConfigs(buttonConfig);

            if (!succeed)
            {
                return;
            }

            if (config.Count <= 0)
            {
                return;
            }
            
            _ac.ButtonConfigs = config;
        }
    }
}
