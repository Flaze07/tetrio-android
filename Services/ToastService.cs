using CommunityToolkit.Maui.Alerts;
using CommunityToolkit.Maui.Core;

namespace TetrioMaui.Services;

public interface IToastService
{
    Task ShowToast(string message);
}

public class ToastService : IToastService
{
    public async Task ShowToast(string message)
    {
        var toast = Toast.Make(message, ToastDuration.Short, 14);
        await toast.Show();
    }
}