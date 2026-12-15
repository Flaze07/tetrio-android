using System.ComponentModel;
using System.Runtime.CompilerServices;
using IconFont.Maui.MaterialDesignIcons;

namespace TetrioMaui.Models;

public record ButtonConfig : INotifyPropertyChanged
{
    public event PropertyChangedEventHandler? PropertyChanged;

    public required string Id { get; set; }

    public required string Keycode
    {
        get;
        set
        {
            if (field == value) return;
            field = value;
            OnPropertyChanged();
            OnPropertyChanged(nameof(Icon));
            OnPropertyChanged(nameof(ActionName));
        }
    }

    public float X
    {
        get;
        set => SetBoundsProperty(ref field, Math.Max(0, value));
    }

    public float Y
    {
        get;
        set => SetBoundsProperty(ref field, Math.Max(0, value));
    }

    public float Width
    {
        get;
        set => SetBoundsProperty(ref field, Math.Max(0, value));
    }

    public float Height
    {
        get;
        set => SetBoundsProperty(ref field, Math.Max(0, value));
    }

    public bool HoverTrigger
    {
        get;
        set
        {
            if (field == value) return;
            field = value;
            OnPropertyChanged();
        }
    } = true;

    public Color Color
    {
        get;
        set
        {
            if (Equals(field, value)) return;
            field = value;
            OnPropertyChanged();
        }
    } = Colors.SlateGray;

    public Rect Bounds => new(X, Y, Width, Height);

    public string Icon => GetIcon(Keycode);

    public string ActionName => GetActionName(Keycode);

    public static string GetActionName(string? keycode) => keycode switch
    {
        "ARROWLEFT" => "moveLeft",
        "ARROWRIGHT" => "moveRight",
        "ARROWDOWN" => "softDrop",
        "SPACE" => "hardDrop",
        "CONTROL" => "rotateCCW",
        "ARROWUP" => "rotateCW",
        "A" => "rotate180",
        "SHIFT" => "hold",
        "ESCAPE" => "exit",
        "R" => "retry",
        "T" => "chat",
        "UNDO" => "undo",
        "HIDE" => "hide",
        "SENDCHAT" => "sendchat",
        "OPTIONS" => "options",
        _ => "empty",
    };

    public static string GetIcon(string? keycode) => keycode switch
    {
        "ARROWLEFT" => MaterialDesignIconsOutlinedRegular.KeyboardArrowLeft,
        "ARROWRIGHT" => MaterialDesignIconsOutlinedRegular.KeyboardArrowRight,
        "ARROWDOWN" => MaterialDesignIconsOutlinedRegular.KeyboardArrowDown,
        "SPACE" => MaterialDesignIconsOutlinedRegular.KeyboardDoubleArrowDown,
        "CONTROL" => MaterialDesignIconsOutlinedRegular.RotateLeft,
        "ARROWUP" => MaterialDesignIconsOutlinedRegular.RotateRight,
        "A" => MaterialDesignIconsOutlinedRegular.Flip,
        "SHIFT" => MaterialDesignIconsOutlinedRegular.CheckBoxOutlineBlank,
        "ESCAPE" => MaterialDesignIconsOutlinedRegular.TransitEnterexit,
        "R" => MaterialDesignIconsOutlinedRegular.Refresh,
        "T" or "SENDCHAT" => MaterialDesignIconsOutlinedRegular.Chat,
        "UNDO" => MaterialDesignIconsOutlinedRegular.Undo,
        "HIDE" => MaterialDesignIconsOutlinedRegular.TrackChanges,
        "OPTIONS" => MaterialDesignIconsOutlinedRegular.Settings,
        "empty" or _ => MaterialDesignIconsOutlinedRegular.QuestionMark,
    };

    private void SetBoundsProperty(ref float field, float value, [CallerMemberName] string? propertyName = null)
    {
        if (field == value) return;
        field = value;
        OnPropertyChanged(propertyName);
        OnPropertyChanged(nameof(Bounds));
    }

    private void OnPropertyChanged([CallerMemberName] string? propertyName = null) =>
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
}
