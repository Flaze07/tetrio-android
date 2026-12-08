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
            string defaultJson = """
            [
              {
                "color": "#FF00FF00",
                "id": "6w5c8my",
                "keycode": "ARROWLEFT",
                "position": {
                  "x": 45.64861297607422,
                  "y": 169.18619537353516
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FFFFA500",
                "id": "eq6oqz0",
                "keycode": "ARROWRIGHT",
                "position": {
                  "x": 201.66667938232422,
                  "y": 168.33333587646484
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FFFF0000",
                "id": "te40bsv",
                "keycode": "CONTROL",
                "position": {
                  "x": 450.5714111328125,
                  "y": 163.19970703125
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FF0000FF",
                "id": "gwx49ip",
                "keycode": "ARROWDOWN",
                "position": {
                  "x": 121.33333587646484,
                  "y": 257.6666946411133
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FF708090",
                "id": "33v9b6e",
                "keycode": "SPACE",
                "position": {
                  "x": 540.2782363891602,
                  "y": 250.55145263671875
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FFFF00FF",
                "id": "g0sy0qh",
                "keycode": "SHIFT",
                "position": {
                  "x": 543.0000114440918,
                  "y": 76.33333206176758
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FFFF0000",
                "id": "vf16gr7",
                "keycode": "ARROWUP",
                "position": {
                  "x": 632.2786064147949,
                  "y": 158.81983947753906
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              },
              {
                "color": "#FFFFFFFF",
                "id": "sbgo4ig",
                "keycode": "A",
                "position": {
                  "x": 129.00000762939453,
                  "y": 75.55564880371094
                },
                "size": {
                  "x": 80,
                  "y": 80
                }
              }
            ]
            """;

            var (config, succeed) = _jsonConverter.JsonToButtonConfigs(defaultJson);

            if (!succeed)
            {
                return;
            }

            if (config.Count <= 0)
            {
                return;
            }
            
            _ac.ButtonConfigs.Clear(); 
            foreach (var button in config)
            {
                _ac.ButtonConfigs.Add(button.ToButtonConfig());
            }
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
            
            _ac.ButtonConfigs.Clear(); 
            foreach (var button in config)
            {
                _ac.ButtonConfigs.Add(button.ToButtonConfig());
            }
        }
    }
}
