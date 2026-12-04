namespace TetrioMaui.Models;

public class AppConfig
{
    public List<ButtonConfig> ButtonConfigs =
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
}