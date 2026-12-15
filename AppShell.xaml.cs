namespace TetrioMaui;

public partial class AppShell : Shell
{
	public AppShell()
	{
		InitializeComponent();
		Routing.RegisterRoute(nameof(ButtonConfigPage), typeof(ButtonConfigPage));
        Routing.RegisterRoute(nameof(GamePage), typeof(GamePage));
	}
}
