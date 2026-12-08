using System.Text.Json;
using System.Text.Json.Serialization;

namespace TetrioMaui.Converter;

public class ColorJsonConverter : JsonConverter<Color>
{
    public override Color Read(
        ref Utf8JsonReader reader, 
        Type typeToConvert, 
        JsonSerializerOptions options)
    {
        string? value = reader.GetString();
        if (string.IsNullOrWhiteSpace(value))
        {
            return Colors.White;
        }

        return Color.TryParse(value, out var color) ? color : Colors.White;
    }

    public override void Write(
        Utf8JsonWriter writer, 
        Color? value, 
        JsonSerializerOptions options)
    {
        if (value is null)
        {
            writer.WriteNullValue();
            return;
        }

        writer.WriteStringValue(value.ToArgbHex());
    }
}