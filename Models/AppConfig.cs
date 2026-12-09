namespace TetrioMaui.Models;

public class AppConfig
{
    public List<ButtonConfig> ButtonConfigs {get; set; } = new();
    public string DefaultJson = """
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
}