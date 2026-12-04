using Microsoft.Extensions.Logging;
using TetrioMaui.ViewModels;

namespace TetrioMaui;

public partial class MainPage : ContentPage
{
    private bool _isLoaded;
    public MainPage(MainViewModel vm)
    {
        InitializeComponent();
        BindingContext = vm;
    }

    protected override async void OnAppearing()
    {
        base.OnAppearing();
        if (_isLoaded) return;
        _isLoaded = true;

        // await Shell.Current.GoToAsync($"{nameof(ButtonConfigPage)}");
    }
}
