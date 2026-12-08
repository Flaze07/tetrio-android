using System.Text.Json;
using TetrioMaui.Converter;
using TetrioMaui.Models;

namespace TetrioMaui.Utilities;

public class ButtonConfigConverter
{
    private readonly JsonSerializerOptions _jsonOptions;

    public ButtonConfigConverter()
    {
        _jsonOptions = new JsonSerializerOptions
        {
            Converters =
            {
                new ColorJsonConverter()
            }
        };
    }

    public (List<ButtonConfigJson>, bool) JsonToButtonConfigs(string input)
    {
        try
        {
            return (JsonSerializer.Deserialize<List<ButtonConfigJson>>(input, _jsonOptions) ?? [], true);
        }
        catch(JsonException)
        {
            return ([], false);
        }
        catch(Exception)
        {
            return ([], false);
        }
    }

    public string ButtonConfigsToJson(List<ButtonConfigJson> configs)
    {
        return JsonSerializer.Serialize(configs, _jsonOptions);
    }
}