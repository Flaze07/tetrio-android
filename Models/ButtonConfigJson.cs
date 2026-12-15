using System.Text.Json.Serialization;
using AndroidX.ConstraintLayout.Core.Widgets;
using Color = Microsoft.Maui.Graphics.Color;

namespace TetrioMaui.Models;

public class ButtonConfigJsonVector2
{
    [JsonPropertyName("x")]
    public required float X {get; set; }
    [JsonPropertyName("y")]
    public required float Y {get; set; }
}

public class ButtonConfigJson
{
    [JsonPropertyName("color")]
    public required Color Color { get; set; }
    [JsonPropertyName("id")]
    public required string Id { get; set; }
    [JsonPropertyName("keycode")]
    public required string Keycode {get; set; }
    [JsonPropertyName("position")]
    public required ButtonConfigJsonVector2 Position { get; set; }
    [JsonPropertyName("size")]
    public required ButtonConfigJsonVector2 Size { get; set; }
    [JsonPropertyName("istap")]
    public bool HoverTrigger {get; set; } = true;
    
    public ButtonConfig ToButtonConfig()
    {
        return new()
        {
            Id = Id,
            Color = Color,
            Keycode = Keycode,
            X = Position.X,
            Y = Position.Y,
            Width = Size.X,
            Height = Size.Y,
        };
    }

    public static ButtonConfigJson FromButtonConfig(ButtonConfig other)
    {
        return new()
        {
            Id = other.Id,
            Color = other.Color,
            Keycode = other.Keycode,
            HoverTrigger = other.HoverTrigger,
            Position = new()
            {
                X = other.X,
                Y = other.Y,
            },
            Size = new()
            {
                X = other.Width,
                Y = other.Height,
            }
        };
    }
}