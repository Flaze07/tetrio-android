using System.ComponentModel;
using System.Runtime.CompilerServices;

namespace TetrioMaui.Models;

public record ButtonConfig : INotifyPropertyChanged
{
    public event PropertyChangedEventHandler? PropertyChanged;

    public required string Id { get; set; }
    public required string Keycode { get; set; }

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

    public bool IsTap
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
