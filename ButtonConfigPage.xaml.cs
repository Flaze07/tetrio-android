using Java.IO;
using Microsoft.Extensions.Logging;
using Microsoft.Maui.Controls;
using TetrioMaui.Models;
using TetrioMaui.ViewModels;

namespace TetrioMaui;

public partial class ButtonConfigPage : ContentPage
{

    private readonly ButtonConfigPageViewModel _vm;
    private readonly Dictionary<string, Point> _touchOffsets = new();

    public ButtonConfigPage(ButtonConfigPageViewModel vm, ILogger<ButtonConfigPage> logger)
    {
        InitializeComponent();
        BindingContext = vm;
        _vm = vm;
    }

    private void OnPointerPressed(object? sender, PointerEventArgs e)
    {
        if (sender is View { BindingContext: ButtonConfig config } view)
        {
            Point? pos = e.GetPosition(view);
            if (pos is not null)
            {
                _touchOffsets[config.Id] = pos.Value;
                _vm.SelectButtonCommand.Execute(config.Id);
            }
        }
    }

    private void OnPointerMoved(object? sender, PointerEventArgs e)
    {
        if (sender is View { BindingContext: ButtonConfig config, Parent: Layout layout } view)
        {
            if (!_touchOffsets.TryGetValue(config.Id, out Point offset))
            {
                Point? viewPos = e.GetPosition(view);
                if (viewPos is null) return;
                offset = viewPos.Value;
                _touchOffsets[config.Id] = offset;
            }

            Point? pos = e.GetPosition(layout);
            if (pos is not null)
            {
                _vm.UpdateButtonPositionCommand.Execute((config.Id, pos.Value.X - offset.X, pos.Value.Y - offset.Y));
            }
        }
    }

    private void OnPointerReleased(object? sender, PointerEventArgs e)
    {
        if (sender is View { BindingContext: ButtonConfig config })
        {
            _touchOffsets.Remove(config.Id);
        }
    }
}