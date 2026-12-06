using System.Text.Json;
using System.Text.Json.Serialization;
using System.Reflection;

namespace TetrioMaui.Converter;

public class ColorJsonConverter : JsonConverter<Color>
{
    public override Color Read(
        ref Utf8JsonReader reader, 
        Type typeToConvert, 
        JsonSerializerOptions options)
    {
        string? hex = reader.GetString();
        if (string.IsNullOrEmpty(hex))
        {
            return Colors.White;
        }

        return Color.FromArgb(hex);
    }

    public override void Write(
        Utf8JsonWriter writer, 
        Color value, 
        JsonSerializerOptions options)
    {
        writer.WriteStringValue(value.ToArgbHex());
    }
}