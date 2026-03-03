using System;
using System.Drawing;
class Program {
    static void Main() {
        int minR = 255, minG = 255, minB = 255;
        using (Bitmap bmp = new Bitmap("logo_backup.png")) {
            for (int x = 0; x < bmp.Width; x++) {
                Color c1 = bmp.GetPixel(x, 0);
                Color c2 = bmp.GetPixel(x, bmp.Height - 1);
                minR = Math.Min(minR, Math.Min(c1.R, c2.R));
                minG = Math.Min(minG, Math.Min(c1.G, c2.G));
                minB = Math.Min(minB, Math.Min(c1.B, c2.B));
            }
            for (int y = 0; y < bmp.Height; y++) {
                Color c1 = bmp.GetPixel(0, y);
                Color c2 = bmp.GetPixel(bmp.Width - 1, y);
                minR = Math.Min(minR, Math.Min(c1.R, c2.R));
                minG = Math.Min(minG, Math.Min(c1.G, c2.G));
                minB = Math.Min(minB, Math.Min(c1.B, c2.B));
            }
        }
        Console.WriteLine("Min border RGB: " + minR + ", " + minG + ", " + minB);
    }
}
