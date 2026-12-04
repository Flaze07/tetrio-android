using Java.IO;
using Microsoft.Extensions.Logging;
using Microsoft.Maui.Controls;
using TetrioMaui.ViewModels;

namespace TetrioMaui;

public partial class ButtonConfigPage : ContentPage
{

    private readonly ButtonConfigPageViewModel _vm;

    public ButtonConfigPage(ButtonConfigPageViewModel vm, ILogger<ButtonConfigPage> logger)
    {
        InitializeComponent();
        BindingContext = vm;
        _vm = vm;
    }

    private void OnPointerMoved(object? sender, PointerEventArgs e)
    {
        // For gesture recognizer events, MAUI passes the *view* as sender, not the recognizer.
        if (sender is View view && view.Parent is Layout layout)
        {
            int index = layout.Children.IndexOf(view);
            Point? pos = e.GetPosition(layout);
            if (index >= 0 && pos is not null)
            {
                _vm.UpdateButtonPositionCommand.Execute((index, pos.Value.X, pos.Value.Y));
            }
        }
    }
}