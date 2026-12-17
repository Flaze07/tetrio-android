using Microsoft.Maui.Controls;
using TetrioMaui.ViewModels;

namespace TetrioMaui;

public partial class GamePage : ContentPage
{
    public GamePage(GamePageViewModel vm)
    {
        InitializeComponent();
        BindingContext = vm;
        vm.WebViewControl = TetrioWebView;
    }
}