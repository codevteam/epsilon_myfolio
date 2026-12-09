Add-Type -AssemblyName PresentationCore
Add-Type -AssemblyName WindowsBase
Add-Type -AssemblyName PresentationFramework
Add-Type -AssemblyName System.Xaml
Add-Type -AssemblyName System.Xml.Linq
$code = @"
using System;
using System.Globalization;
using System.Linq;
using System.Text.RegularExpressions;
using System.Windows;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Xml.Linq;
public static class TextOverlay {
 public static void Render(string input,string output,int width,int height,int offsetY) {
  var doc=XDocument.Load(input); var visual=new DrawingVisual();
  using(var dc=visual.RenderOpen()) {
   foreach(var e in doc.Descendants().Where(x=>x.Name.LocalName=="text")) {
    var s=string.Concat(e.Nodes().OfType<XText>().Select(t=>t.Value)); if(String.IsNullOrWhiteSpace(s)) continue;
    double x=Val(e,"x",0), y=Val(e,"y",0)-offsetY, size=Val(e,"font-size",14);
    if(y < -50 || y > height+80) continue;
    int wt=(int)Val(e,"font-weight",500); var color=ColorFrom(e);
    bool rtl=Regex.IsMatch(s,"[\u0600-\u06FF]");
    var flow=rtl?FlowDirection.RightToLeft:FlowDirection.LeftToRight;
    var ft=new FormattedText(s,CultureInfo.GetCultureInfo(rtl?"fa-IR":"en-US"),flow,new Typeface(new FontFamily("Tahoma"),FontStyles.Normal,FontWeight.FromOpenTypeWeight(wt),FontStretches.Normal),size,new SolidColorBrush(color),1.0);
    var bounds=ft.BuildGeometry(new Point(0,0)).Bounds;
    double xx=x; var anchor=(string)e.Attribute("text-anchor") ?? "start";
    if(anchor=="end") xx-=bounds.Right; else if(anchor=="middle") xx-=bounds.Left+bounds.Width/2; else xx-=bounds.Left;
    dc.DrawText(ft,new Point(xx,y-ft.Baseline));
   }
  }
  var bmp=new RenderTargetBitmap(width,height,96,96,PixelFormats.Pbgra32); bmp.Render(visual);
  var enc=new PngBitmapEncoder(); enc.Frames.Add(BitmapFrame.Create(bmp)); using(var fs=System.IO.File.Create(output)) enc.Save(fs);
 }
 static double Val(XElement e,string k,double d){double v; return Double.TryParse((string)e.Attribute(k),NumberStyles.Any,CultureInfo.InvariantCulture,out v)?v:d;}
 static Color ColorFrom(XElement e){string c=(string)e.Attribute("fill") ?? ""; var st=(string)e.Attribute("style") ?? ""; var m=Regex.Match(st,"fill:\\s*(#[0-9a-fA-F]{6})"); if(m.Success)c=m.Groups[1].Value; if(Regex.IsMatch(c,"^#[0-9a-fA-F]{6}$"))return (Color)ColorConverter.ConvertFromString(c); return Colors.Black;}
}
"@
$references = @(
    [System.Windows.Media.DrawingVisual].Assembly.Location,
    [System.Windows.Window].Assembly.Location,
    [System.Windows.Point].Assembly.Location,
    [System.Windows.Markup.XamlReader].Assembly.Location,
    [System.Linq.Enumerable].Assembly.Location,
    [System.Xml.Linq.XDocument].Assembly.Location,
    [System.Xml.XmlReader].Assembly.Location,
    [System.Text.RegularExpressions.Regex].Assembly.Location,
    [System.ComponentModel.TypeConverter].Assembly.Location
)
Add-Type -TypeDefinition $code -ReferencedAssemblies $references
$items=@(
 @('01-home-desktop.svg','01-home-desktop-text.png',1440,1000,0),
 @('02-home-mobile.svg','02-home-mobile-text.png',390,844,0),
 @('03-project-detail.svg','03-project-detail-text.png',1440,1000,0),
 @('04-admin-dashboard.svg','04-admin-dashboard-text.png',1440,1000,0)
)
foreach($i in $items){[TextOverlay]::Render((Join-Path 'design/penpot' $i[0]),(Join-Path 'design/penpot' $i[1]),$i[2],$i[3],$i[4]);Write-Output $i[1]}

