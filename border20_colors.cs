using System;
using System.Drawing;
class Program {
    static void Main() {
        int minR = 255, minG = 255, minB = 255;
        int maxR = 0, maxG = 0, maxB = 0;
        using (Bitmap bmp = new Bitmap("logo_backup.png")) {
            for (int x = 0; x < 20; x++) {
                for (int y = 0; y < bmp.Height; y++) {
                    Color c = bmp.GetPixel(x, y);
                    minR = Math.Min(minR, c.R);
                    minG = Math.Min(minG, c.G);
                    minB = Math.Min(minB, c.B);
                    maxR = Math.Max(maxR, c.R);
                    maxG = Math.Max(maxG, c.G);
                    maxB = Math.Max(maxB, c.B);
                }
            }
        }
        Console.WriteLine("Left border 20px Min RGB: " + minR + ", " + minG + ", " + minB);
        Console.WriteLine("Left border 20px Max RGB: " + maxR + ", " + maxG + ", " + maxB);
    }
}
