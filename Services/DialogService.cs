namespace TetrioMaui.Services;

public interface IDialogService
{
    Task<bool> ShowAlert(string title, string message, string accept, string cancel);
}

public class DialogService : IDialogService
{
    public async Task<bool> ShowAlert(string title, string message, string accept, string cancel)
    {
        if (Application.Current?.Windows.FirstOrDefault()?.Page is Page page)
        {
            return await page.DisplayAlertAsync(title, message, accept, cancel);
        }

        return false;
    }
}