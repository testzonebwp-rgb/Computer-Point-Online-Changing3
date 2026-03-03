using System;
using System.Drawing;
using System.Drawing.Imaging;

class Program
{
    static void Main()
    {
        string inputPath = "logo.png";
        
        // Ensure backup exists
        if (!System.IO.File.Exists("logo_backup.png"))
            System.IO.File.Copy(inputPath, "logo_backup.png");
            
        using (Bitmap original = new Bitmap("logo_backup.png"))
        {
            using (Bitmap newBitmap = new Bitmap(original.Width, original.Height, PixelFormat.Format32bppArgb))
            {
                using (Graphics g = Graphics.FromImage(newBitmap))
                {
                    g.Clear(Color.White);
                    g.DrawImage(original, 0, 0);
                }
                
                // For cases where background is light gray instead of transparent
                for (int y = 0; y < newBitmap.Height; y++)
                {
                    for (int x = 0; x < newBitmap.Width; x++)
                    {
                        Color p = newBitmap.GetPixel(x, y);
                        // If it's very light gray/off-white, make it pure white
                        if (p.R > 210 && p.G > 210 && p.B > 210)
                        {
                            newBitmap.SetPixel(x, y, Color.White);
                        }
                    }
                }
                newBitmap.Save("logo_white.png", ImageFormat.Png);
            }
        }
        
        System.IO.File.Copy("logo_white.png", "logo.png", true);
        Console.WriteLine("Done making background white.");
    }
}
