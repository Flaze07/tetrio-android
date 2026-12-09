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

    public (List<ButtonConfig>, bool) JsonToButtonConfigs(string input)
    {
        try
        {
            var result = new List<ButtonConfig>();
            var temp = JsonSerializer.Deserialize<List<ButtonConfigJson>>(input, _jsonOptions) ?? [];
            foreach (var button in temp)
            {
                result.Add(button.ToButtonConfig());
            }

            return (result, true);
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