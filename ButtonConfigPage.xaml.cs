using Java.IO;
using Microsoft.Extensions.Logging;
using Microsoft.Maui.Controls;
using TetrioMaui.Models;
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
        if (sender is View { BindingContext: ButtonConfig config, Parent: Layout layout })
        {
            Point? pos = e.GetPosition(layout);
            if (pos is not null)
            {
                _vm.UpdateButtonPositionCommand.Execute((config.Id, pos.Value.X, pos.Value.Y));
            }
        }
    }
}